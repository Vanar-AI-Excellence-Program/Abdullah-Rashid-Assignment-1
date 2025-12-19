<script lang="ts">
	import Button from '$lib/components/Button.svelte';
	import Input from '$lib/components/Input.svelte';
	import Alert from '$lib/components/Alert.svelte';

	let email = $state('');
	let loading = $state(false);
	let error = $state('');
	let success = $state('');

	async function handleSubmit(e: Event) {
		e.preventDefault();
		error = '';
		success = '';
		loading = true;

		try {
			const response = await fetch('/api/auth/forgot-password', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ email })
			});

			const data = await response.json();

			if (!response.ok) {
				error = data.error || 'Failed to send reset email';
				return;
			}

			success = 'If an account exists with this email, you will receive a password reset link shortly.';
			email = '';
		} catch (err) {
			error = 'An unexpected error occurred';
		} finally {
			loading = false;
		}
	}
</script>

<svelte:head>
	<title>Forgot Password - Auth App</title>
</svelte:head>

<div class="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
	<div class="max-w-md w-full space-y-8">
		<div class="text-center">
			<a href="/" class="text-3xl font-bold text-indigo-600">AuthApp</a>
			<h2 class="mt-6 text-2xl font-bold text-gray-900">Forgot your password?</h2>
			<p class="mt-2 text-sm text-gray-600">
				Enter your email address and we'll send you a link to reset your password.
			</p>
		</div>

		<div class="bg-white py-8 px-6 shadow-lg rounded-lg">
			{#if error}
				<div class="mb-4">
					<Alert type="error">{error}</Alert>
				</div>
			{/if}

			{#if success}
				<div class="mb-4">
					<Alert type="success">{success}</Alert>
				</div>
			{/if}

			<form class="space-y-6" onsubmit={handleSubmit}>
				<Input
					type="email"
					name="email"
					label="Email Address"
					bind:value={email}
					placeholder="you@example.com"
					required
					autocomplete="email"
				/>

				<Button type="submit" {loading} class="w-full">
					{loading ? 'Sending...' : 'Send Reset Link'}
				</Button>
			</form>

			<div class="mt-6 text-center">
				<a href="/auth/signin" class="text-sm font-medium text-indigo-600 hover:text-indigo-500">
					Back to Sign In
				</a>
			</div>
		</div>
	</div>
</div>