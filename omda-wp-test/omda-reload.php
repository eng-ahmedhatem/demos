<?php
/* Test helper (mu-plugin): /?omda_reload=<git sha> pulls the 3 templates from GitHub and replaces the test content. Admins only. */
add_action('init', function () {
	if (empty($_GET['omda_reload']) || !current_user_can('manage_options')) return;
	$sha = preg_replace('/[^a-f0-9]/', '', $_GET['omda_reload']);
	$get = function ($f) use ($sha) {
		$r = wp_remote_get("https://raw.githubusercontent.com/eng-ahmedhatem/demos/$sha/omda-wp-test/$f", ['timeout' => 60]);
		return is_wp_error($r) ? null : json_decode(wp_remote_retrieve_body($r), true);
	};
	$out = [];
	/* the approved static design, served from the same site for side-by-side checks */
	$r = wp_remote_get('https://raw.githubusercontent.com/eng-ahmedhatem/demos/c428153/01.html', ['timeout' => 60]);
	if (!is_wp_error($r)) { file_put_contents(ABSPATH . 'v33.html', wp_remote_retrieve_body($r)); $out[] = 'v33 ok'; }
	foreach (['home' => (int) get_option('page_on_front'), 'header' => 'type_header', 'footer' => 'type_footer'] as $k => $target) {
		$t = $get("omda-$k.json");
		if (!$t) { $out[] = "$k: download failed"; continue; }
		if ($k === 'home') { $id = $target; }
		else {
			$ids = get_posts(['post_type' => 'elementor-hf', 'meta_key' => 'ehf_template_type', 'meta_value' => $target, 'fields' => 'ids', 'numberposts' => 1]);
			$id = $ids[0];
		}
		update_post_meta($id, '_elementor_data', wp_slash(wp_json_encode($t['content'])));
		if (!empty($t['page_settings'])) update_post_meta($id, '_elementor_page_settings', $t['page_settings']);
		$out[] = "$k: $id ok";
	}
	if (class_exists('\Elementor\Plugin')) \Elementor\Plugin::$instance->files_manager->clear_cache();
	wp_die('<p id="omda-reload">' . esc_html(implode(' | ', $out)) . '</p><p><a href="' . esc_url(home_url('/')) . '">home</a></p>', 'omda reload', ['response' => 200]);
});
