<script lang="ts">
	import type { CtaLink } from '../types';

	export let title = 'Ready to build your next system?';
	export let subtitle =
		'Tell us about your goals. We will map the right tech stack, timeline, and delivery plan to support your growth.';
	export let primaryCta: CtaLink = { label: 'Book a discovery call', href: '/contact' };
	export let secondaryCta: CtaLink = { label: 'View XenLogix', href: '/xenlogix' };
	export let checklist: string[] = [
		'Dedicated product + engineering squad',
		'Transparent timelines and delivery updates',
		'Support and optimization after launch'
	];
	export let imageSrc = '/cta.png';
	export let imageAlt = 'Xenith dashboard';
	export let note =
		'Shipping operational dashboards, order tracking, and staff management tools.';
</script>

<section class="section">
	<div class="container">
		<div class="cta-grid">
			<div>
				<h2>{title}</h2>
				<p class="subtext">{subtitle}</p>
				<div class="cta-row">
					<a class="btn primary" href={primaryCta.href}>{primaryCta.label}</a>
					<a class="btn ghost" href={secondaryCta.href}>{secondaryCta.label}</a>
				</div>
				<ul class="checklist">
					{#each checklist as item}
						<li>
							<span>+</span>
							{item}
						</li>
					{/each}
				</ul>
			</div>
			<div class="cta-panel">
				<img src={imageSrc} alt={imageAlt} class="rounded-xl" />
				<p class="note">{note}</p>
			</div>
		</div>
	</div>
</section>
