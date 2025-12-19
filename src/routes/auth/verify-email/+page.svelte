<script lang="ts">
	import { onMount } from 'svelte';
	import { page } from '$app/stores';
	import { goto } from '$app/navigation';
	import Button from '$lib/components/Button.svelte';
	import Alert from '$lib/components/Alert.svelte';

	let loading = $state(true);
	let error = $state('');
	let success = $state(false);

	onMount(async () => {
		const token = $page.url.searchParams.get('token');

		if (!token) {
			error = 'Invalid verification link';
			loading = false;
			return;
		}

		try {
			const response = await fetch('/api/auth/verify-email', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ token })
			});

			const data = await response.json();

			if (!response.ok) {
				error = data.error || 'Verification failed';
			} else {
				success = true;
			}
		} catch (err) {
			error = 'An unexpected error occurred';
		} finally {
			loading = false;
		}
	});
</script>

<svelte:head>
	<title>Verify Email - Auth App</title>
</svelte:head>

<div class="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
	<div class="max-w-md w-full space-y-8 text-center">
		<div>
			<a href="/" class="text-3xl font-bold text-indigo-600">AuthApp</a>
			<h2 class="mt-6 text-2xl font-bold text-gray-900">Email Verification</h2>
		</div>

		<div class="bg-white py-8 px-6 shadow-lg rounded-lg">
			{#if loading}
				<div class="flex flex-col items-center">
					<svg class="animate-spin h-10 w-10 text-indigo-600 mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
						<circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
						<path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
					</svg>
					<p class="text-gray-600">Verifying your email...</p>
				</div>
			{:else if success}
				<Alert type="success">Your email has been verified successfully!</Alert>
				<p class="mt-4 text-gray-600">You can now sign in to your account.</p>
				<div class="mt-6">
					<Button onclick={() => goto('/auth/signin')} class="w-full">Sign In</Button>
				</div>
			{:else if error}
				<Alert type="error">{error}</Alert>
				<p class="mt-4 text-gray-600">Please try again or request a new verification link.</p>
				<div class="mt-6">
					<a href="/auth/signin">
						<Button variant="secondary" class="w-full">Back to Sign In</Button>
					</a>
				</div>
			{/if}
		</div>
	</div>
</div>