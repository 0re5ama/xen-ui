<script lang="ts">
	import type { FeatureItem } from '../types';

	export let title = 'Our Services';
	export let subtitle =
		'We combine product thinking, solid engineering, and human-centered design to deliver platforms that feel effortless.';
	export let items: FeatureItem[] = [
		{
			title: 'CRM Development',
			description:
				'Tailored CRM solutions that centralize customer data, boost productivity, and build long-term relationships.',
			badge: 'CRM'
		},
		{
			title: 'ERP Solutions',
			description:
				'Reliable ERP systems that integrate workflows, automate reporting, and keep operations aligned.',
			badge: 'ERP'
		},
		{
			title: 'Custom Software',
			description:
				'Bespoke platforms that meet your unique business requirements and scale with confidence.',
			badge: 'DEV'
		},
		{
			title: 'Web Experiences',
			description:
				'Performance-first websites and portals designed for engagement, clarity, and conversion.',
			badge: 'WEB'
		}
	];
</script>

<section class="section">
	<div class="container">
		<h2>{title}</h2>
		<p class="subtext">{subtitle}</p>
		<div class="cards">
			{#each items as item}
				<article class="card">
					<div class="icon-badge">{item.badge ?? item.title.slice(0, 3).toUpperCase()}</div>
					<h3>{item.title}</h3>
					<p>{item.description}</p>
				</article>
			{/each}
		</div>
	</div>
</section>
