<script lang="ts">
	import { goto, invalidateAll } from '$app/navigation';
	import Button from '$lib/components/Button.svelte';
	import Input from '$lib/components/Input.svelte';
	import Alert from '$lib/components/Alert.svelte';

	interface Props {
		data: {
			user?: {
				id?: string;
				name?: string | null;
				email?: string | null;
				image?: string | null;
				createdAt?: Date;
				updatedAt?: Date;
			} | null;
		};
	}

	let { data }: Props = $props();

	let name = $state('');
	let image = $state('');
	let loading = $state(false);
	let error = $state('');
	let success = $state('');

	$effect(() => {
		name = data.user?.name || '';
		image = data.user?.image || '';
	});

	async function handleSignOut() {
		await fetch('/api/auth/logout', { method: 'POST' });
		await invalidateAll();
		goto('/');
	}

	async function handleSubmit(e: Event) {
		e.preventDefault();
		error = '';
		success = '';
		loading = true;

		try {
			const response = await fetch('/api/user/profile', {
				method: 'PUT',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ name, image })
			});

			const result = await response.json();

			if (!response.ok) {
				error = result.error || 'Failed to update profile';
				return;
			}

			success = 'Profile updated successfully!';
		} catch (err) {
			error = 'An unexpected error occurred';
		} finally {
			loading = false;
		}
	}

	function formatDate(date: Date | undefined): string {
		if (!date) return 'Unknown';
		return new Date(date).toLocaleDateString();
	}
</script>

<svelte:head>
	<title>Profile - Auth App</title>
</svelte:head>

<div class="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
	<nav class="bg-white/80 backdrop-blur-sm shadow-lg border-b border-white/20">
		<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
			<div class="flex justify-between h-16 items-center">
				<div class="flex items-center gap-8">
					<a href="/" class="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent hover:scale-105 transition-transform duration-200">AuthApp</a>
					<div class="hidden md:flex items-center gap-4">
						<a href="/dashboard" class="text-gray-600 hover:text-indigo-600 px-3 py-2 rounded-md hover:bg-indigo-50 transition-all duration-200">Dashboard</a>
						<a href="/profile" class="text-indigo-600 font-medium px-3 py-2 rounded-md bg-indigo-50">Profile</a>
					</div>
				</div>
				<div class="flex items-center gap-4">
					<Button onclick={handleSignOut} variant="secondary" class="hover:scale-105 transition-transform duration-200">Sign Out</Button>
				</div>
			</div>
		</div>
	</nav>

	<main class="max-w-3xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
		<div class="mb-8">
			<h1 class="text-3xl font-bold bg-gradient-to-r from-gray-900 to-indigo-800 bg-clip-text text-transparent">Profile Settings</h1>
			<p class="mt-2 text-gray-600">Manage your account information</p>
		</div>

		<div class="bg-white/80 backdrop-blur-sm rounded-xl shadow-xl border border-white/20 hover:shadow-2xl transition-shadow duration-300">
			<div class="px-6 py-4 border-b border-gray-200 bg-gradient-to-r from-gray-50 to-white rounded-t-xl">
				<h2 class="text-lg font-medium text-gray-900">Personal Information</h2>
			</div>
			<div class="p-6">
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

				<form onsubmit={handleSubmit} class="space-y-6">
					<div class="grid grid-cols-1 md:grid-cols-2 gap-6">
						<div>
							<label for="email" class="block text-sm font-medium text-gray-700 mb-1">Email</label>
							<input
								type="email"
								id="email"
								name="email"
								value={data.user?.email}
								disabled
								class="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100 text-gray-500 cursor-not-allowed sm:text-sm"
							/>
							<p class="mt-1 text-xs text-gray-500">Email cannot be changed</p>
						</div>

						<Input
							name="name"
							label="Full Name"
							bind:value={name}
							placeholder="Your name"
							autocomplete="name"
						/>
					</div>

					<!-- <Input
						name="image"
						label="Profile Image URL"
						bind:value={image}
						placeholder="https://example.com/avatar.jpg"
					/> -->

					<div class="pt-4 border-t border-gray-200">
						<div class="flex justify-between items-center">
							<div class="text-sm text-gray-500">
								<p>Account created: {formatDate(data.user?.createdAt)}</p>
								<p>Last updated: {formatDate(data.user?.updatedAt)}</p>
							</div>
							<Button type="submit" {loading} class="hover:scale-105 transition-transform duration-200">
								{loading ? 'Saving...' : 'Save Changes'}
							</Button>
						</div>
					</div>
				</form>
			</div>
		</div>

		<!-- <div class="mt-8 bg-white rounded-lg shadow border border-red-200">
			<div class="px-6 py-4 border-b border-red-200 bg-red-50 rounded-t-lg">
				<h2 class="text-lg font-medium text-red-800">Danger Zone</h2>
			</div>
			<div class="p-6">
				<p class="text-sm text-gray-600 mb-4">
					Once you delete your account, there is no going back. Please be certain.
				</p>
				<Button variant="danger" disabled>Delete Account (Coming Soon)</Button>
			</div>
		</div> -->
	</main>
</div>