<script lang="ts">
	import { page } from '$app/stores';
	import { goto } from '$app/navigation';
	import Button from '$lib/components/Button.svelte';
	import Input from '$lib/components/Input.svelte';
	import Alert from '$lib/components/Alert.svelte';

	let password = $state('');
	let confirmPassword = $state('');
	let loading = $state(false);
	let error = $state('');
	let success = $state(false);

	const token = $page.url.searchParams.get('token');

	async function handleSubmit(e: Event) {
		e.preventDefault();
		error = '';

		if (password !== confirmPassword) {
			error = 'Passwords do not match';
			return;
		}

		if (password.length < 8) {
			error = 'Password must be at least 8 characters';
			return;
		}

		loading = true;

		try {
			const response = await fetch('/api/auth/reset-password', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ token, password })
			});

			const data = await response.json();

			if (!response.ok) {
				error = data.error || 'Failed to reset password';
				return;
			}

			success = true;
		} catch (err) {
			error = 'An unexpected error occurred';
		} finally {
			loading = false;
		}
	}
</script>

<svelte:head>
	<title>Reset Password - Auth App</title>
</svelte:head>

<div class="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
	<div class="max-w-md w-full space-y-8">
		<div class="text-center">
			<a href="/" class="text-3xl font-bold text-indigo-600">AuthApp</a>
			<h2 class="mt-6 text-2xl font-bold text-gray-900">Reset your password</h2>
		</div>

		<div class="bg-white py-8 px-6 shadow-lg rounded-lg">
			{#if !token}
				<Alert type="error">Invalid reset link</Alert>
				<div class="mt-6 text-center">
					<a href="/auth/forgot-password">
						<Button variant="secondary" class="w-full">Request New Link</Button>
					</a>
				</div>
			{:else if success}
				<Alert type="success">Your password has been reset successfully!</Alert>
				<p class="mt-4 text-gray-600 text-center">You can now sign in with your new password.</p>
				<div class="mt-6">
					<Button onclick={() => goto('/auth/signin')} class="w-full">Sign In</Button>
				</div>
			{:else}
				{#if error}
					<div class="mb-4">
						<Alert type="error">{error}</Alert>
					</div>
				{/if}

				<form class="space-y-6" onsubmit={handleSubmit}>
					<Input
						type="password"
						name="password"
						label="New Password"
						bind:value={password}
						placeholder="••••••••"
						required
						autocomplete="new-password"
					/>

					<Input
						type="password"
						name="confirmPassword"
						label="Confirm New Password"
						bind:value={confirmPassword}
						placeholder="••••••••"
						required
						autocomplete="new-password"
					/>

					<Button type="submit" {loading} class="w-full">
						{loading ? 'Resetting...' : 'Reset Password'}
					</Button>
				</form>
			{/if}
		</div>
	</div>
</div>