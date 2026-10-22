<script lang="ts">
	let { src, alt }: { src: string; alt: string } = $props();
</script>

<span class="logo-mark logo-mark-mono">
	<img {src} {alt} width="384" height="176" />
</span>
