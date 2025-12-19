declare global {
	namespace App {
		interface Locals {
			session: {
				user: {
					id: string;
					name?: string | null;
					email?: string | null;
					image?: string | null;
				};
			} | null;
		}
		interface PageData {
			session: {
				user: {
					id: string;
					name?: string | null;
					email?: string | null;
					image?: string | null;
				};
			} | null;
		}
	}
}

export {};