import { defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "bbboo",
		compatibilityDate: "2026-12-16",
		domains: ["bibbidibobbidi.boo"],
		assets: {
			notFoundHandling: "404-page",
		},
		observability: {
			enabled: true,
		},
	},
});
