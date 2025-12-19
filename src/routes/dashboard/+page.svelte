<script lang="ts">
	import { goto, invalidateAll } from '$app/navigation';
	import Button from '$lib/components/Button.svelte';

	interface Props {
		data: {
			user?: {
				id?: string;
				name?: string | null;
				email?: string | null;
				image?: string | null;
			};
		};
	}

	let { data }: Props = $props();

	async function handleSignOut() {
		await fetch('/api/auth/logout', { method: 'POST' });
		await invalidateAll();
		goto('/');
	}
</script>

<svelte:head>
	<title>Dashboard - Auth App</title>
</svelte:head>

<div class="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
	<nav class="bg-white/80 backdrop-blur-sm shadow-lg border-b border-white/20">
		<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
			<div class="flex justify-between h-16 items-center">
				<div class="flex items-center gap-8">
					<a href="/" class="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent hover:scale-105 transition-transform duration-200">AuthApp</a>
					<div class="hidden md:flex items-center gap-4">
						<a href="/dashboard" class="text-indigo-600 font-medium px-3 py-2 rounded-md bg-indigo-50 hover:bg-indigo-100 transition-colors duration-200">Dashboard</a>
						<a href="/profile" class="text-gray-600 hover:text-indigo-600 px-3 py-2 rounded-md hover:bg-gray-50 transition-all duration-200">Profile</a>
					</div>
				</div>
				<div class="flex items-center gap-4">
					<span class="text-sm text-gray-600 bg-white/50 px-3 py-1 rounded-full">
						Welcome, {data.user?.name || data.user?.email}
					</span>
					<Button onclick={handleSignOut} variant="secondary" class="hover:scale-105 transition-transform duration-200">Sign Out</Button>
				</div>
			</div>
		</div>
	</nav>

	<main class="max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
		<div class="mb-8 animate-fade-in">
			<h1 class="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">Dashboard</h1>
			<p class="mt-2 text-gray-600 text-lg">Welcome to your protected dashboard!</p>
		</div>

		<div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
			<div class="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl hover:scale-105 transition-all duration-300 cursor-pointer group border border-gray-100">
				<div class="flex items-center">
					<div class="p-3 rounded-full bg-gradient-to-br from-indigo-100 to-indigo-200 text-indigo-600 group-hover:from-indigo-200 group-hover:to-indigo-300 transition-all duration-300">
						<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
						</svg>
					</div>
					<div class="ml-4">
						<p class="text-sm font-medium text-gray-600 group-hover:text-indigo-600 transition-colors duration-200">Account Status</p>
						<p class="text-lg font-semibold text-gray-900 group-hover:text-indigo-700 transition-colors duration-200">Active</p>
					</div>
				</div>
			</div>

			<div class="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl hover:scale-105 transition-all duration-300 cursor-pointer group border border-gray-100">
				<div class="flex items-center">
					<div class="p-3 rounded-full bg-gradient-to-br from-green-100 to-green-200 text-green-600 group-hover:from-green-200 group-hover:to-green-300 transition-all duration-300">
						<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
						</svg>
					</div>
					<div class="ml-4">
						<p class="text-sm font-medium text-gray-600 group-hover:text-green-600 transition-colors duration-200">Session Type</p>
						<p class="text-lg font-semibold text-gray-900 group-hover:text-green-700 transition-colors duration-200">Database Session</p>
					</div>
				</div>
			</div>

			<div class="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl hover:scale-105 transition-all duration-300 cursor-pointer group border border-gray-100">
				<div class="flex items-center">
					<div class="p-3 rounded-full bg-gradient-to-br from-purple-100 to-purple-200 text-purple-600 group-hover:from-purple-200 group-hover:to-purple-300 transition-all duration-300">
						<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
						</svg>
					</div>
					<div class="ml-4">
						<p class="text-sm font-medium text-gray-600 group-hover:text-purple-600 transition-colors duration-200">Security</p>
						<p class="text-lg font-semibold text-gray-900 group-hover:text-purple-700 transition-colors duration-200">Protected</p>
					</div>
				</div>
			</div>
		</div>

		<div class="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 border border-gray-100">
			<div class="px-6 py-4 border-b border-gray-200 bg-gradient-to-r from-gray-50 to-white rounded-t-xl">
				<h2 class="text-lg font-medium text-gray-900">Your Session Information</h2>
			</div>
			<div class="p-6">
				<dl class="grid grid-cols-1 md:grid-cols-2 gap-6">
					<div class="hover:bg-gray-50 p-3 rounded-lg transition-colors duration-200">
						<dt class="text-sm font-medium text-gray-500">User ID</dt>
						<dd class="mt-1 text-sm text-gray-900 font-mono bg-gray-50 p-2 rounded hover:bg-gray-100 transition-colors duration-200">{data.user?.id}</dd>
					</div>
					<div class="hover:bg-gray-50 p-3 rounded-lg transition-colors duration-200">
						<dt class="text-sm font-medium text-gray-500">Email</dt>
						<dd class="mt-1 text-sm text-gray-900 hover:text-indigo-600 transition-colors duration-200">{data.user?.email}</dd>
					</div>
					<div class="hover:bg-gray-50 p-3 rounded-lg transition-colors duration-200">
						<dt class="text-sm font-medium text-gray-500">Name</dt>
						<dd class="mt-1 text-sm text-gray-900 hover:text-indigo-600 transition-colors duration-200">{data.user?.name || 'Not set'}</dd>
					</div>
					<div class="hover:bg-gray-50 p-3 rounded-lg transition-colors duration-200">
						<dt class="text-sm font-medium text-gray-500">Authentication Method</dt>
						<dd class="mt-1 text-sm text-gray-900 hover:text-indigo-600 transition-colors duration-200">Email & Password (Database Session)</dd>
					</div>
				</dl>
			</div>
		</div>
	</main>
</div>

<style>
	@keyframes fade-in {
		from {
			opacity: 0;
			transform: translateY(20px);
		}
		to {
			opacity: 1;
			transform: translateY(0);
		}
	}

	.animate-fade-in {
		animation: fade-in 0.6s ease-out;
	}
</style>