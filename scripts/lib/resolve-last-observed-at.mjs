export function resolveLastObservedAt({
  datasetId,
  value,
  sourceObservedAt,
  previous,
}) {
  if (sourceObservedAt) return sourceObservedAt;

  if (
    previous &&
    previous.value === value &&
    typeof previous.lastObservedAt === "string"
  ) {
    return previous.lastObservedAt;
  }

  throw new Error(
    `Cannot refresh ${datasetId}: no source observation date is available for the changed value.`
  );
}
