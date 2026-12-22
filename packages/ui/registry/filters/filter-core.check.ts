import assert from "node:assert/strict";
import { setTimeout } from "node:timers/promises";
import { effectScope, ref } from "vue";

import { matchesFilterOption, toggleFilterValue, useFieldOptions } from "./filter-core.ts";

const active = { value: "active", label: "Active" };
const pending = { value: "pending", label: "Pending" };

assert.deepEqual(toggleFilterValue([], pending.value, false), ["pending"]);
assert.deepEqual(toggleFilterValue(["active"], pending.value, true), ["active", "pending"]);
assert.deepEqual(toggleFilterValue(["active", "pending"], active.value, true), ["pending"]);
assert.equal(matchesFilterOption(active, "pending"), false);
assert.equal(matchesFilterOption(pending, "PEND"), true);

const scope = effectScope();
const query = ref("");
const requests: {
  query: string;
  resolve: (options: (typeof active)[]) => void;
  reject: (reason: Error) => void;
}[] = [];
const options = scope.run(() =>
  useFieldOptions(
    {
      loadOptions(query) {
        return new Promise<(typeof active)[]>((resolve, reject) =>
          requests.push({ query, resolve, reject }),
        );
      },
    },
    query,
    true,
  ),
)!;

try {
  assert.equal(requests[0].query, "");
  query.value = "pending";
  requests[0].resolve([active]);
  await Promise.resolve();
  assert.equal(requests.length, 1);
  assert.deepEqual(options.options.value, []);
  assert.equal(options.loading.value, true);

  await setTimeout(250);
  assert.equal(requests[1].query, "pending");
  requests[1].resolve([pending]);
  await Promise.resolve();
  assert.deepEqual(options.options.value, [pending]);

  query.value = "other";
  assert.deepEqual(options.options.value, []);
  assert.deepEqual(options.resolveSelected([pending.value]), [pending]);
  await setTimeout(250);
  query.value = "pending";
  requests[2].reject(new Error("stale failure"));
  await Promise.resolve();
  assert.equal(options.error.value, false);

  await setTimeout(250);
  assert.equal(requests[3].query, "pending");
  requests[3].reject(new Error("current failure"));
  await Promise.resolve();
  assert.equal(options.error.value, true);
  assert.equal(options.loading.value, false);
} finally {
  scope.stop();
}
