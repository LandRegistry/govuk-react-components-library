// Thin wrapper so tests can mock a full page reload: jsdom doesn't allow
// window.location (or its reload method) to be replaced, and on Node 26 and
// later even `delete window.location` throws.
export function reloadPage(): void {
  window.location.reload();
}
