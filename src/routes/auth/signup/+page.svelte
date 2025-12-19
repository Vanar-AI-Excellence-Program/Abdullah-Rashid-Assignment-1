<script lang="ts">
	import Button from '$lib/components/Button.svelte';
	import Input from '$lib/components/Input.svelte';
	import Alert from '$lib/components/Alert.svelte';

	let name = $state('');
	let email = $state('');
	let password = $state('');
	let confirmPassword = $state('');
	let loading = $state(false);
	let error = $state('');
	let success = $state('');

	async function handleSubmit(e: Event) {
		e.preventDefault();
		error = '';
		success = '';

		// Validation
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
			const response = await fetch('/api/auth/register', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ name, email, password })
			});

			const data = await response.json();

			if (!response.ok) {
				error = data.error || 'Registration failed';
				return;
			}

			success = 'Account created successfully! Please check your email to verify your account before signing in.';
			// Clear form
			name = '';
			email = '';
			password = '';
			confirmPassword = '';
		} catch (err) {
			error = 'An unexpected error occurred';
		} finally {
			loading = false;
		}
	}
</script>

<svelte:head>
	<title>Sign Up - Auth App</title>
</svelte:head>

<div class="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
	<div class="max-w-md w-full space-y-8">
		<div class="text-center">
			<a href="/" class="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent hover:scale-105 transition-transform duration-200">AuthApp</a>
			<h2 class="mt-6 text-2xl font-bold text-gray-900">Create your account</h2>
			<p class="mt-2 text-sm text-gray-600">
				Already have an account?
				<a href="/auth/signin" class="font-medium text-indigo-600 hover:text-purple-600 transition-colors duration-200">
					Sign in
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
				<div class="text-center">
					<a href="/auth/signin">
						<Button variant="primary" class="w-full hover:scale-105 transition-transform duration-200">Go to Sign In</Button>
					</a>
				</div>
			{:else}
				<form class="space-y-6" onsubmit={handleSubmit}>
					<Input
						name="name"
						label="Full Name"
						bind:value={name}
						placeholder="John Doe"
						autocomplete="name"
					/>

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
						autocomplete="new-password"
					/>

					<Input
						type="password"
						name="confirmPassword"
						label="Confirm Password"
						bind:value={confirmPassword}
						placeholder="••••••••"
						required
						autocomplete="new-password"
					/>

					<Button type="submit" {loading} class="w-full hover:scale-105 transition-transform duration-200">
						{loading ? 'Creating Account...' : 'Create Account'}
					</Button>
				</form>
			{/if}
		</div>
	</div>
</div>