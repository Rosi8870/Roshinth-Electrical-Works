export function showToast(message: string, type: 'success' | 'error' = 'success') {
  if (typeof document === 'undefined') return;
  const toast = document.getElementById('toast');
  if (!toast) return;
  const title = toast.querySelector('.toast-title') as HTMLElement | null;
  const msg = toast.querySelector('.toast-message') as HTMLElement | null;

  toast.className = `premium-toast ${type} show`;
  if (title) title.innerText = type === 'success' ? 'Success' : 'Error';
  if (msg) msg.innerText = message;

  window.setTimeout(() => {
    toast.className = 'premium-toast';
  }, 4000);
}

