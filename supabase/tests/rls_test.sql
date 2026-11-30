-- ============================================================================
-- Supabase Row Level Security (RLS) & Rate Limit Verification Script
-- Run this inside Supabase Dashboard -> SQL Editor (or local Postgres with mocked auth).
-- Every test records [PASS] or [FAIL] into a temporary results table.
-- Returns a single SELECT query with full test status.
-- Fully self-cleaning: removes all test fixtures even if errors occur.
-- ============================================================================

create temp table if not exists rls_test_results (
  id serial primary key,
  test_case text not null,
  status text not null,
  detail text not null
);

truncate table rls_test_results;

do $$
declare
  v_user_a uuid := 'a0000000-0000-0000-0000-000000000001'::uuid;
  v_user_b uuid := 'b0000000-0000-0000-0000-000000000002'::uuid;
  v_admin  uuid := 'e0000000-0000-0000-0000-000000000003'::uuid;
  v_comment_a uuid;
  v_comment_b uuid;
  v_rows_affected integer;
  v_test_failed boolean;
  v_error_msg text;
  v_count integer;
begin
  -- 0. Cleanup any lingering previous test fixtures
  set local role postgres;
  delete from public.comments where user_id in (v_user_a, v_user_b, v_admin);
  delete from public.admins where user_id in (v_user_a, v_user_b, v_admin);
  delete from auth.users where id in (v_user_a, v_user_b, v_admin);

  -- 1. Insert minimal mock auth.users for foreign key references
  insert into auth.users (id, aud, role, email)
  values
    (v_user_a, 'authenticated', 'authenticated', 'fixture-user-a@test.local'),
    (v_user_b, 'authenticated', 'authenticated', 'fixture-user-b@test.local'),
    (v_admin,  'authenticated', 'authenticated', 'fixture-admin@test.local')
  on conflict (id) do nothing;

  -- 2. Setup Mock Admin in public.admins
  insert into public.admins (user_id) values (v_admin);

  -- --------------------------------------------------------------------------
  -- TEST A: User A cannot delete User B's comment
  -- --------------------------------------------------------------------------
  begin
    -- Insert comment as User B
    perform set_config('request.jwt.claims', json_build_object('sub', v_user_b::text, 'role', 'authenticated')::text, true);
    set local role authenticated;
    insert into public.comments (user_id, name, message, approved)
    values (v_user_b, 'User B', 'Comment from User B', true)
    returning id into v_comment_b;

    -- Attempt deletion as User A
    perform set_config('request.jwt.claims', json_build_object('sub', v_user_a::text, 'role', 'authenticated')::text, true);
    set local role authenticated;
    delete from public.comments where id = v_comment_b;
    get diagnostics v_rows_affected = row_count;

    -- Reset to postgres superuser to check
    set local role postgres;
    select count(*) into v_count from public.comments where id = v_comment_b;

    if v_rows_affected = 0 and v_count = 1 then
      insert into rls_test_results (test_case, status, detail)
      values ('Test A', 'PASS', 'User A cannot delete User B comment (0 rows affected)');
    else
      insert into rls_test_results (test_case, status, detail)
      values ('Test A', 'FAIL', 'User A was able to delete User B comment');
    end if;
  exception when others then
    set local role postgres;
    insert into rls_test_results (test_case, status, detail)
    values ('Test A', 'FAIL', 'Unexpected exception: ' || sqlerrm);
  end;

  -- --------------------------------------------------------------------------
  -- TEST B: Anon role cannot insert comments (requires authenticated session)
  -- --------------------------------------------------------------------------
  begin
    perform set_config('request.jwt.claims', '{}', true);
    set local role anon;

    v_test_failed := false;
    begin
      insert into public.comments (name, message, approved)
      values ('Anon Spammer', 'Trying to insert without auth', true);
      v_test_failed := true;
    exception when others then
      -- Expected: RLS rejects insert for anon role
      null;
    end;

    set local role postgres;
    if v_test_failed then
      insert into rls_test_results (test_case, status, detail)
      values ('Test B', 'FAIL', 'Anon role was able to insert comment');
    else
      insert into rls_test_results (test_case, status, detail)
      values ('Test B', 'PASS', 'Anon role strictly rejected from inserting comments');
    end if;
  exception when others then
    set local role postgres;
    insert into rls_test_results (test_case, status, detail)
    values ('Test B', 'FAIL', 'Unexpected exception: ' || sqlerrm);
  end;

  -- --------------------------------------------------------------------------
  -- TEST C: Visitor cannot insert with approved = false or with spoofed user_id
  -- --------------------------------------------------------------------------
  begin
    perform set_config('request.jwt.claims', json_build_object('sub', v_user_a::text, 'role', 'authenticated')::text, true);
    set local role authenticated;

    -- Case C1: approved = false
    v_test_failed := false;
    begin
      insert into public.comments (user_id, name, message, approved)
      values (v_user_a, 'User A', 'Trying to insert hidden row', false);
      v_test_failed := true;
    exception when others then
      null;
    end;

    -- Case C2: spoofed user_id
    begin
      insert into public.comments (user_id, name, message, approved)
      values (v_user_b, 'User A', 'Spoofing User B ID', true);
      v_test_failed := true;
    exception when others then
      null;
    end;

    set local role postgres;
    if v_test_failed then
      insert into rls_test_results (test_case, status, detail)
      values ('Test C', 'FAIL', 'Visitor was able to insert hidden or spoofed comment');
    else
      insert into rls_test_results (test_case, status, detail)
      values ('Test C', 'PASS', 'Visitor cannot insert with approved=false or spoofed user_id');
    end if;
  exception when others then
    set local role postgres;
    insert into rls_test_results (test_case, status, detail)
    values ('Test C', 'FAIL', 'Unexpected exception: ' || sqlerrm);
  end;

  -- --------------------------------------------------------------------------
  -- TEST D: Non-admin cannot update comments (hide/unhide)
  -- --------------------------------------------------------------------------
  begin
    perform set_config('request.jwt.claims', json_build_object('sub', v_user_a::text, 'role', 'authenticated')::text, true);
    set local role authenticated;

    update public.comments set approved = false where id = v_comment_b;
    get diagnostics v_rows_affected = row_count;

    set local role postgres;
    select approved into v_test_failed from public.comments where id = v_comment_b;

    if v_rows_affected = 0 and v_test_failed = true then
      insert into rls_test_results (test_case, status, detail)
      values ('Test D', 'PASS', 'Non-admin cannot update comments (0 rows affected)');
    else
      insert into rls_test_results (test_case, status, detail)
      values ('Test D', 'FAIL', 'Non-admin was able to update comment approved status');
    end if;
  exception when others then
    set local role postgres;
    insert into rls_test_results (test_case, status, detail)
    values ('Test D', 'FAIL', 'Unexpected exception: ' || sqlerrm);
  end;

  -- --------------------------------------------------------------------------
  -- TEST E: Admin can update (hide/unhide) and delete any comment
  -- --------------------------------------------------------------------------
  begin
    perform set_config('request.jwt.claims', json_build_object('sub', v_admin::text, 'role', 'authenticated')::text, true);
    set local role authenticated;

    -- Admin updates approved status
    update public.comments set approved = false where id = v_comment_b;
    get diagnostics v_rows_affected = row_count;

    set local role postgres;
    select approved into v_test_failed from public.comments where id = v_comment_b;

    perform set_config('request.jwt.claims', json_build_object('sub', v_admin::text, 'role', 'authenticated')::text, true);
    set local role authenticated;

    -- Admin deletes comment
    delete from public.comments where id = v_comment_b;
    get diagnostics v_count = row_count;

    set local role postgres;
    if v_rows_affected = 1 and v_test_failed = false and v_count = 1 then
      insert into rls_test_results (test_case, status, detail)
      values ('Test E', 'PASS', 'Admin can successfully update and delete any comment');
    else
      insert into rls_test_results (test_case, status, detail)
      values ('Test E', 'FAIL', 'Admin moderation action failed');
    end if;
  exception when others then
    set local role postgres;
    insert into rls_test_results (test_case, status, detail)
    values ('Test E', 'FAIL', 'Unexpected exception: ' || sqlerrm);
  end;

  -- --------------------------------------------------------------------------
  -- TEST F: Rate limit triggers: 30-second cooldown and 10 comments/day cap
  -- --------------------------------------------------------------------------
  begin
    perform set_config('request.jwt.claims', json_build_object('sub', v_user_a::text, 'role', 'authenticated')::text, true);
    set local role authenticated;

    -- First comment
    insert into public.comments (user_id, name, message, approved)
    values (v_user_a, 'User A', 'Initial comment 1', true)
    returning id into v_comment_a;

    -- Second comment immediately (< 30s) -> Must raise RATE_LIMIT_COOLDOWN
    v_test_failed := false;
    v_error_msg := '';
    begin
      insert into public.comments (user_id, name, message, approved)
      values (v_user_a, 'User A', 'Immediate second comment', true);
      v_test_failed := true;
    exception when others then
      v_error_msg := sqlerrm;
    end;

    set local role postgres;
    if not v_test_failed and v_error_msg like '%RATE_LIMIT_COOLDOWN%' then
      insert into rls_test_results (test_case, status, detail)
      values ('Test F1', 'PASS', '30-second cooldown trigger fired correctly');
    else
      insert into rls_test_results (test_case, status, detail)
      values ('Test F1', 'FAIL', 'Cooldown trigger did not fire as expected: ' || v_error_msg);
    end if;

    -- Test F2: Daily limit of 10 comments
    -- Temporarily disable trigger while inserting past comments so they don't trip 30s cooldown
    alter table public.comments disable trigger trg_enforce_comment_rate_limit;
    insert into public.comments (user_id, name, message, approved, created_at)
    select v_user_a, 'User A', 'Past comment ' || i, true, now() - (i || ' minutes')::interval
    from generate_series(2, 10) as i;
    alter table public.comments enable trigger trg_enforce_comment_rate_limit;

    -- 11th comment from User A should trigger RATE_LIMIT_DAILY
    perform set_config('request.jwt.claims', json_build_object('sub', v_user_a::text, 'role', 'authenticated')::text, true);
    set local role authenticated;

    v_test_failed := false;
    v_error_msg := '';
    begin
      set local role postgres;
      update public.comments set created_at = now() - interval '35 seconds' where user_id = v_user_a;
      set local role authenticated;

      insert into public.comments (user_id, name, message, approved)
      values (v_user_a, 'User A', '11th comment exceeding daily cap', true);
      v_test_failed := true;
    exception when others then
      v_error_msg := sqlerrm;
    end;

    set local role postgres;
    if not v_test_failed and v_error_msg like '%RATE_LIMIT_DAILY%' then
      insert into rls_test_results (test_case, status, detail)
      values ('Test F2', 'PASS', 'Daily limit of 10 comments triggered correctly');
    else
      insert into rls_test_results (test_case, status, detail)
      values ('Test F2', 'FAIL', 'Daily limit trigger did not fire as expected: ' || v_error_msg);
    end if;
  exception when others then
    set local role postgres;
    insert into rls_test_results (test_case, status, detail)
    values ('Test F', 'FAIL', 'Unexpected exception in rate limit test: ' || sqlerrm);
  end;

  -- --------------------------------------------------------------------------
  -- CLEANUP TEST FIXTURES
  -- --------------------------------------------------------------------------
  set local role postgres;
  delete from public.comments where user_id in (v_user_a, v_user_b, v_admin);
  delete from public.admins where user_id in (v_user_a, v_user_b, v_admin);
  delete from auth.users where id in (v_user_a, v_user_b, v_admin);
end;
$$;

-- Output test results in a standard SQL tabular format
select test_case, status, detail from rls_test_results order by id;
