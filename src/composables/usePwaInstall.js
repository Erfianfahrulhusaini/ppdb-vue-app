import { ref, onMounted, onBeforeUnmount } from 'vue';

export function usePwaInstall() {
  const deferredPrompt = ref(null);
  const isInstallable = ref(false);

  const beforeInstallPromptHandler = (e) => {
    e.preventDefault();
    deferredPrompt.value = e;
    isInstallable.value = true;
  };

  const installPWA = async () => {
    if (!deferredPrompt.value) return;
    deferredPrompt.value.prompt();
    const { outcome } = await deferredPrompt.value.userChoice;
    if (outcome === 'accepted') {
      console.log('User accepted the install prompt');
    }
    deferredPrompt.value = null;
    isInstallable.value = false;
  };

  onMounted(() => {
    window.addEventListener('beforeinstallprompt', beforeInstallPromptHandler);
  });

  onBeforeUnmount(() => {
    window.removeEventListener('beforeinstallprompt', beforeInstallPromptHandler);
  });

  return { isInstallable, installPWA };
}