<script lang="ts">
	import { onMount } from 'svelte';
	import type { CtaLink, NavLink } from '../types';

	type ThemePreference = 'light' | 'dark' | 'system';
	type ResolvedTheme = 'light' | 'dark';

	export let brandTitle = 'Xenith Tech';
	export let brandSubtitle = '';
	export let brandHref = '/';
	export let brandLogoSrc = '/logo-white.png';
	export let brandLogoAlt = 'Xenith Tech';
	export let navLinks: NavLink[] = [];
	export let ctaLink: CtaLink | null = null;
	export let ariaLabel = 'Main navigation';
	export let showThemeSwitch = false;

	let menuOpen = false;
	let theme: ResolvedTheme = 'dark';
	let preference: ThemePreference = 'system';
	let mediaQuery: MediaQueryList | null = null;

	const toggleMenu = () => {
		menuOpen = !menuOpen;
	};

	const resolveTheme = (value: ThemePreference): ResolvedTheme => {
		if (value === 'system') {
			return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
		}
		return value;
	};

	const applyTheme = (value: ThemePreference) => {
		preference = value;
		theme = resolveTheme(value);
		document.documentElement.dataset.theme = theme;
		document.documentElement.dataset.themePreference = value;
		try {
			localStorage.setItem('themePreference', value);
		} catch (error) {
			// Ignore storage errors (private mode, etc.)
		}
	};

	const setPreference = (value: ThemePreference) => applyTheme(value);

	onMount(() => {
		const stored = document.documentElement.dataset.themePreference;
		if (stored === 'light' || stored === 'dark' || stored === 'system') {
			preference = stored;
			theme = resolveTheme(stored);
		}

		mediaQuery = window.matchMedia('(prefers-color-scheme: light)');
		const handleChange = () => {
			if (preference === 'system') {
				applyTheme('system');
			}
		};
		mediaQuery.addEventListener('change', handleChange);

		return () => {
			mediaQuery?.removeEventListener('change', handleChange);
		};
	});
</script>

<header class="site-header">
	<div class="container header-inner">
		<a class="brand" href={brandHref} aria-label={ariaLabel}>
			<img class="brand-logo" src={brandLogoSrc} alt={brandLogoAlt} />
			<div class="brand-text">
				<div class="brand-title">{brandTitle}</div>
				{#if brandSubtitle}
					<div class="brand-subtitle">{brandSubtitle}</div>
				{/if}
			</div>
		</a>

		<nav class="nav">
			{#each navLinks as link}
				<a class={link.className ?? ''} href={link.href} aria-label={link.ariaLabel ?? undefined}>
					{link.label}
				</a>
			{/each}
			{#if ctaLink}
				<a class="nav-cta" href={ctaLink.href}>{ctaLink.label}</a>
			{/if}
			{#if showThemeSwitch}
				<div class="theme-switch" role="group" aria-label="Theme">
					<button
						class={`theme-btn ${preference === 'light' ? 'is-active' : ''}`}
						type="button"
						aria-label="Light theme"
						aria-pressed={preference === 'light'}
						title="Light theme"
						on:click={() => setPreference('light')}
					>
						<i class="fa-solid fa-sun" aria-hidden="true"></i>
					</button>
					<button
						class={`theme-btn ${preference === 'system' ? 'is-active' : ''}`}
						type="button"
						aria-label="System theme"
						aria-pressed={preference === 'system'}
						title="System theme"
						on:click={() => setPreference('system')}
					>
						<i class="fa-solid fa-desktop" aria-hidden="true"></i>
					</button>
					<button
						class={`theme-btn ${preference === 'dark' ? 'is-active' : ''}`}
						type="button"
						aria-label="Dark theme"
						aria-pressed={preference === 'dark'}
						title="Dark theme"
						on:click={() => setPreference('dark')}
					>
						<i class="fa-solid fa-moon" aria-hidden="true"></i>
					</button>
				</div>
			{/if}
		</nav>

		<button
			class="menu-btn"
			aria-label="Open menu"
			aria-expanded={menuOpen}
			on:click={toggleMenu}
		>
			<span></span><span></span><span></span>
		</button>
	</div>

	<div class="mobile-nav" hidden={!menuOpen}>
		{#each navLinks as link}
			<a class={link.className ?? ''} href={link.href} aria-label={link.ariaLabel ?? undefined}>
				{link.label}
			</a>
		{/each}
		{#if ctaLink}
			<a class="nav-cta" href={ctaLink.href}>{ctaLink.label}</a>
		{/if}
		{#if showThemeSwitch}
			<div class="theme-switch" role="group" aria-label="Theme">
				<button
					class={`theme-btn ${preference === 'light' ? 'is-active' : ''}`}
					type="button"
					aria-label="Light theme"
					aria-pressed={preference === 'light'}
					title="Light theme"
					on:click={() => setPreference('light')}
				>
					<i class="fa-solid fa-sun" aria-hidden="true"></i>
				</button>
				<button
					class={`theme-btn ${preference === 'system' ? 'is-active' : ''}`}
					type="button"
					aria-label="System theme"
					aria-pressed={preference === 'system'}
					title="System theme"
					on:click={() => setPreference('system')}
				>
					<i class="fa-solid fa-desktop" aria-hidden="true"></i>
				</button>
				<button
					class={`theme-btn ${preference === 'dark' ? 'is-active' : ''}`}
					type="button"
					aria-label="Dark theme"
					aria-pressed={preference === 'dark'}
					title="Dark theme"
					on:click={() => setPreference('dark')}
				>
					<i class="fa-solid fa-moon" aria-hidden="true"></i>
				</button>
			</div>
		{/if}
	</div>
</header>
