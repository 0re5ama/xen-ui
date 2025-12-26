<script lang="ts">
	import type { CtaLink, PanelItem } from '../types';

	export let badge = 'Now shipping XenLogix for logistics teams';
	export let titlePrefix = 'Build calm, capable software with';
	export let accentText = 'Xenith';
	export let titleSuffix = '';
	export let description =
		'We design digital systems that reduce clutter, speed up operations, and keep your teams focused on the work that matters.';
	export let primaryCta: CtaLink = { label: 'Start a Project', href: '/contact' };
	export let secondaryCta: CtaLink = { label: 'Explore XenLogix', href: '/xenlogix' };
	export let trustPills: string[] = ['ERP + CRM builds', 'Web & mobile delivery', 'Dedicated support'];

	export let panelTitle = 'What you get with Xenith';
	export let panelSubtitle =
		'A dedicated squad that designs, ships, and supports every release.';
	export let panelItems: PanelItem[] = [
		{
			title: 'Strategy + Design',
			description: 'Product discovery, UX flows, and experience design to align teams.'
		},
		{
			title: 'Engineering',
			description: 'Custom software, integrations, automation, and reliable delivery.'
		},
		{
			title: 'Partnership',
			description: 'Long-term support with analytics, optimization, and training.'
		}
	];
	export let panelNote =
		'Based in Nepal. Delivering for teams across logistics, retail, and operations.';
</script>

<section class="hero">
	<div class="container hero-grid">
		<div>
			<div class="badge">{badge}</div>
			<h1>
				{titlePrefix} <span class="brand-accent">{accentText}</span>{titleSuffix}
			</h1>
			<p class="lead">{description}</p>
			<div class="cta-row">
				<a class="btn primary" href={primaryCta.href}>{primaryCta.label}</a>
				<a class="btn ghost" href={secondaryCta.href}>{secondaryCta.label}</a>
			</div>
			<div class="trust-row">
				{#each trustPills as pill}
					<div class="trust-pill">{pill}</div>
				{/each}
			</div>
		</div>
		<div class="hero-card">
			<h2>{panelTitle}</h2>
			<p class="subtext">{panelSubtitle}</p>
			<div class="hero-list">
				{#each panelItems as item}
					<div class="hero-list-item">
						<strong>{item.title}</strong>
						{item.description}
					</div>
				{/each}
			</div>
			{#if panelNote}
				<div class="note">{panelNote}</div>
			{/if}
		</div>
	</div>
</section>
