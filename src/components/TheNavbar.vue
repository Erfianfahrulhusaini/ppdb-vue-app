<script setup>
import { ref } from 'vue';

const isNavOpen = ref(false);

const toggleNav = () => {
  isNavOpen.value = !isNavOpen.value;
};

const closeNav = () => {
  isNavOpen.value = false;
};
</script>

<template>
  <header class="header">
    <nav class="navbar">
      <div class="nav-logo">
        <router-link to="/">
          <img src="/Logo SLB.png" alt="Logo Sekolah">
          <span>PPDB SLB</span>
        </router-link>
      </div>

      <ul class="nav-links" :class="{ 'nav-open': isNavOpen }">
        <li><router-link to="/" @click="closeNav">Beranda</router-link></li>
        <li><router-link to="/profil-sekolah" @click="closeNav">Profil Sekolah</router-link></li>
        <li><router-link to="/alur" @click="closeNav">Alur</router-link></li>
        <li><router-link to="/faq" @click="closeNav">FAQ</router-link></li>
        <li class="mobile-only">
          <router-link to="/login" class="btn-login-mobile" @click="closeNav">Login</router-link>
        </li>
      </ul>

      <div class="nav-actions">
        <router-link to="/login" class="btn-login">Login</router-link>
        <button class="hamburger" @click="toggleNav" aria-label="Toggle Navigation">
          <span></span><span></span><span></span>
        </button>
      </div>
    </nav>
  </header>
</template>

<style scoped>
.header { background-color: white; box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08); z-index: 1000; }
.navbar { display: flex; justify-content: space-between; align-items: center; height: 70px; padding: 0 2rem; max-width: 1200px; margin: 0 auto; }
.nav-logo a { display: flex; align-items: center; gap: 10px; text-decoration: none; color: var(--secondary-color); font-weight: 700; font-size: 1.2rem; }
.nav-logo img { height: 40px; }
.nav-links { display: flex; gap: 2rem; list-style: none; margin: 0; padding: 0; align-items: center; }
.nav-links a { text-decoration: none; color: #333; font-weight: 600; transition: color 0.3s ease; }
.nav-links a:hover, .nav-links a.router-link-exact-active { color: var(--primary-color); }
.nav-actions { display: flex; align-items: center; gap: 1rem; }
.btn-login { background-color: var(--primary-color); color: white; padding: 10px 20px; border-radius: 8px; text-decoration: none; font-weight: 600; }
.hamburger { display: none; background: none; border: none; cursor: pointer; flex-direction: column; gap: 5px; }
.hamburger span { display: block; width: 25px; height: 3px; background-color: var(--secondary-color); border-radius: 3px; }
.mobile-only { display: none; }

@media (max-width: 768px) {
  .nav-links {
    display: none;
    flex-direction: column;
    position: absolute;
    top: 70px;
    left: 0;
    width: 100%;
    background-color: white;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
    padding: 1rem 0 2rem 0;
    gap: 1.5rem;
  }
  .nav-links.nav-open { display: flex; }
  .nav-actions .btn-login { display: none; }
  .hamburger { display: flex; }
  .mobile-only { display: block; margin-top: 1rem; }
  .btn-login-mobile { background-color: var(--primary-color); color: white !important; padding: 10px 40px; border-radius: 8px; text-decoration: none; font-weight: 600; }
}
</style>