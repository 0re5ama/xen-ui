<script lang="ts">
	export let title = 'Trusted by teams that move fast';
	export let subtitle =
		'Logistics leaders rely on XenLogix and Xenith support to simplify their day-to-day operations.';
	export let quote =
		'"XenLogix has streamlined our courier operations with its intuitive interface and real-time tracking. It reduced errors, improved efficiency, and boosted customer satisfaction."';
	export let authorName = 'Mr. Sudarshan Khadka';
	export let authorTitle = 'CEO - Easytake Courier';
	export let authorImage = 'https://app.easytakenepal.com/logo.png';
</script>

<section class="section alt">
	<div class="container">
		<h2>{title}</h2>
		<p class="subtext">{subtitle}</p>
		<div class="testimonial">
			<p>{quote}</p>
			<div class="testimonial-meta">
				<img alt={authorName} src={authorImage} />
				<div>
					<div>{authorName}</div>
					<div>{authorTitle}</div>
				</div>
			</div>
		</div>
	</div>
</section>
