<script lang="ts">
	import type { FooterLink } from '../types';

	export let brandTitle = 'Xenith Tech';
	export let brandSubtitle = '';
	export let brandLogoSrc = '/logo-white.png';
	export let brandLogoAlt = 'Xenith Tech';
	export let links: FooterLink[] = [];
	export let footerNote: string | null = null;

	const year = new Date().getFullYear();

	const note = footerNote ?? (brandSubtitle ? `(c) ${year} ${brandSubtitle}` : `(c) ${year}`);
</script>

<footer class="footer">
	<div class="container">
		<div class="footer-inner">
			<div class="footer-brand">
				<img class="footer-logo" src={brandLogoSrc} alt={brandLogoAlt} />
				<div>
					<div class="brand-title">{brandTitle}</div>
					{#if brandSubtitle}
						<div class="footer-sub">{brandSubtitle}</div>
					{/if}
				</div>
			</div>
			{#if links.length}
				<div class="footer-links">
					{#each links as link}
						<a href={link.href} aria-label={link.ariaLabel ?? undefined}>{link.label}</a>
					{/each}
				</div>
			{/if}
		</div>
		{#if note}
			<div class="footer-bottom">{note}</div>
		{/if}
	</div>
</footer>
