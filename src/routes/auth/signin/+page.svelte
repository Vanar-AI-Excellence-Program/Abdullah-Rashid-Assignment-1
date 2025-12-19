<script lang="ts">
	import { goto } from '$app/navigation';
	import Button from '$lib/components/Button.svelte';
	import Input from '$lib/components/Input.svelte';
	import Alert from '$lib/components/Alert.svelte';

	let email = $state('');
	let password = $state('');
	let loading = $state(false);
	let resendLoading = $state(false);
	let error = $state('');
	let success = $state('');
	let needsVerification = $state(false);
	let unverifiedEmail = $state('');

	async function handleSubmit(e: Event) {
		e.preventDefault();
		error = '';
		success = '';
		needsVerification = false;
		loading = true;

		try {
			const response = await fetch('/api/auth/login', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ email, password })
			});

			const data = await response.json();

			if (!response.ok) {
				if (data.needsVerification) {
					needsVerification = true;
					unverifiedEmail = data.email;
					error = data.error;
				} else {
					error = data.error || 'Invalid email or password';
				}
				return;
			}

			goto('/dashboard');
		} catch (err) {
			error = 'An unexpected error occurred';
		} finally {
			loading = false;
		}
	}

	async function handleResendVerification() {
		resendLoading = true;
		error = '';
		success = '';

		try {
			const response = await fetch('/api/auth/resend-verification', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ email: unverifiedEmail })
			});

			const data = await response.json();

			if (!response.ok) {
				error = data.error || 'Failed to send verification email';
				return;
			}

			success = 'Verification email sent! Please check your inbox.';
			needsVerification = false;
		} catch (err) {
			error = 'An unexpected error occurred';
		} finally {
			resendLoading = false;
		}
	}
</script>

<svelte:head>
	<title>Sign In - Auth App</title>
</svelte:head>

<div class="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
	<div class="max-w-md w-full space-y-8">
		<div class="text-center">
			<a href="/" class="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent hover:scale-105 transition-transform duration-200">AuthApp</a>
			<h2 class="mt-6 text-2xl font-bold text-gray-900">Sign in to your account</h2>
			<p class="mt-2 text-sm text-gray-600">
				Don't have an account?
				<a href="/auth/signup" class="font-medium text-indigo-600 hover:text-purple-600 transition-colors duration-200">
					Sign up
				</a>
			</p>
		</div>

		<div class="bg-white/80 backdrop-blur-sm py-8 px-6 shadow-xl rounded-xl border border-white/20">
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

			{#if needsVerification}
				<div class="mb-4">
					<Button onclick={handleResendVerification} loading={resendLoading} variant="secondary" class="w-full hover:scale-105 transition-transform duration-200">
						{resendLoading ? 'Sending...' : 'Resend Verification Email'}
					</Button>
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

				<Input
					type="password"
					name="password"
					label="Password"
					bind:value={password}
					placeholder="••••••••"
					required
					autocomplete="current-password"
				/>

				<div class="flex items-center justify-end">
					<a href="/auth/forgot-password" class="text-sm font-medium text-indigo-600 hover:text-purple-600 transition-colors duration-200">
						Forgot your password?
					</a>
				</div>

				<Button type="submit" {loading} class="w-full hover:scale-105 transition-transform duration-200">
					{loading ? 'Signing In...' : 'Sign In'}
				</Button>
			</form>
		</div>
	</div>
</div>