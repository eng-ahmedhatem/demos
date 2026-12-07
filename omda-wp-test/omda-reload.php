<?php
/* Test helper (mu-plugin, test site only). Admins only.
   /?omda_self=<sha>      update this file from GitHub
   /?omda_reload=<sha>    load the 3 templates from GitHub (+ the approved static design as /v33.html)
   /?omda_controls=a,b    list the control names/defaults of Elementor elements (widgets or "container") */
add_action('init', function () {
	if (!current_user_can('manage_options')) return;
	$raw = function ($sha, $path) {
		$r = wp_remote_get("https://raw.githubusercontent.com/eng-ahmedhatem/demos/$sha/$path", ['timeout' => 60]);
		return is_wp_error($r) || wp_remote_retrieve_response_code($r) != 200 ? null : wp_remote_retrieve_body($r);
	};
	if (!empty($_GET['omda_self'])) {
		$b = $raw(preg_replace('/[^a-f0-9]/', '', $_GET['omda_self']), 'omda-wp-test/omda-reload.php');
		wp_die('<p id="omda-out">' . ($b && file_put_contents(__FILE__, $b) ? 'self ok' : 'self failed') . '</p>', 'omda', ['response' => 200]);
	}
	if (!empty($_GET['omda_reload'])) {
		$sha = preg_replace('/[^a-f0-9]/', '', $_GET['omda_reload']);
		$out = [];
		$b = $raw('c428153', '01.html');
		if ($b) { file_put_contents(ABSPATH . 'v33.html', $b); $out[] = 'v33 ok'; }
		foreach (['home' => (int) get_option('page_on_front'), 'header' => 'type_header', 'footer' => 'type_footer'] as $k => $target) {
			$t = json_decode((string) $raw($sha, "omda-wp-test/omda-$k.json"), true);
			if (!$t) { $out[] = "$k: download failed"; continue; }
			if ($k === 'home') $id = $target;
			else { $ids = get_posts(['post_type' => 'elementor-hf', 'meta_key' => 'ehf_template_type', 'meta_value' => $target, 'fields' => 'ids', 'numberposts' => 1]); $id = $ids[0]; }
			update_post_meta($id, '_elementor_data', wp_slash(wp_json_encode($t['content'])));
			if (!empty($t['page_settings'])) update_post_meta($id, '_elementor_page_settings', $t['page_settings']);
			delete_post_meta($id, '_elementor_css');
			$out[] = "$k: $id ok";
		}
		if (class_exists('\Elementor\Plugin')) \Elementor\Plugin::$instance->files_manager->clear_cache();
		wp_die('<p id="omda-out">' . esc_html(implode(' | ', $out)) . '</p>', 'omda', ['response' => 200]);
	}
	if (!empty($_GET['omda_controls']) && class_exists('\Elementor\Plugin')) {
		add_action('wp_loaded', function () {
			$res = [];
			foreach (explode(',', sanitize_text_field($_GET['omda_controls'])) as $n) {
				$el = $n === 'container' ? \Elementor\Plugin::$instance->elements_manager->get_element_types('container') : \Elementor\Plugin::$instance->widgets_manager->get_widget_types($n);
				if (!$el) { $res[$n] = null; continue; }
				foreach ($el->get_controls() as $k => $c) {
					if (in_array($c['type'], ['section', 'tab', 'tabs', 'heading', 'divider', 'raw_html'], true)) continue;
					$res[$n][$k] = [$c['type'], isset($c['default']) ? $c['default'] : null, isset($c['options']) && is_array($c['options']) ? array_keys($c['options']) : null];
				}
			}
			header('Content-Type: application/json');
			echo wp_json_encode($res);
			exit;
		}, 99);
	}
});
