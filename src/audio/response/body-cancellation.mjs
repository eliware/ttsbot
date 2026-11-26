function cancelResponseBody(responseBody) {
  try {
    if (typeof responseBody?.destroy === "function") responseBody.destroy();
    else responseBody?.cancel?.()?.catch?.(() => {});
  } catch {}
}

export default cancelResponseBody;
