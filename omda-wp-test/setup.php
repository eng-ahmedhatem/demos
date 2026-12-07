<?php
/* Test site for the Omda Elementor templates (WordPress Playground). */
require_once '/wordpress/wp-load.php';
require_once ABSPATH . 'wp-admin/includes/media.php';
require_once ABSPATH . 'wp-admin/includes/file.php';
require_once ABSPATH . 'wp-admin/includes/image.php';
wp_set_current_user(1);
$dir = '/wordpress/omda/';
$data = function ($f) use ($dir) { return json_decode(file_get_contents($dir . $f), true); };

function omda_el_post($type, $title, $content, $extra = []) {
	$id = wp_insert_post(array_merge(['post_type' => $type, 'post_status' => 'publish', 'post_title' => $title], $extra));
	update_post_meta($id, '_elementor_edit_mode', 'builder');
	update_post_meta($id, '_elementor_version', defined('ELEMENTOR_VERSION') ? ELEMENTOR_VERSION : '3.0.0');
	update_post_meta($id, '_elementor_data', wp_slash(wp_json_encode($content)));
	return $id;
}

/* logo from WordPress */
$tmp = download_url('https://raw.githubusercontent.com/eng-ahmedhatem/demos/main/omda-assets/omda-logo.webp');
if (!is_wp_error($tmp)) {
	$att = media_handle_sideload(['name' => 'omda-logo.webp', 'tmp_name' => $tmp], 0);
	if (!is_wp_error($att)) set_theme_mod('custom_logo', $att);
}
update_option('blogname', 'ونش العمدة لرفع الأثاث');

/* menus */
$menus = [
	'omda-main' => [['الخدمات', '/#services'], ['الأوناش', '/#equipment'], ['السعر', '/#calc'], ['ليه العمدة', '/#why'], ['خطوات الحجز', '/#steps'], ['المناطق', '/#areas'], ['أسئلة', '/#faq']],
	'omda-footer-services' => [['ونش رفع عفش', '/#services'], ['نقل الأثاث', '/#services'], ['فك وتركيب', '/#services'], ['تغليف', '/#services'], ['أنواع الأوناش', '/#equipment']],
	'omda-footer-areas' => [['التجمع الخامس', '/sample-page/'], ['مدينة نصر', '/sample-page/'], ['المعادي', '/sample-page/'], ['أكتوبر', '/sample-page/'], ['الهرم وفيصل', '/sample-page/']],
	'omda-footer-links' => [['نقل الأثاث بالقاهرة', '/sample-page/'], ['نقل الأثاث بالجيزة', '/sample-page/'], ['النقل بالمحافظات', '/sample-page/'], ['المدونة', '/sample-page/'], ['اتصل بنا', '/sample-page/']],
];
foreach ($menus as $slug => $items) {
	$mid = wp_create_nav_menu($slug);
	foreach ($items as $i => $it) wp_update_nav_menu_item($mid, 0, ['menu-item-title' => $it[0], 'menu-item-url' => home_url($it[1]), 'menu-item-status' => 'publish', 'menu-item-type' => 'custom', 'menu-item-position' => $i + 1]);
}

/* home page */
$home = $data('omda-home.json');
$pid = omda_el_post('page', 'الرئيسية', $home['content']);
update_post_meta($pid, '_wp_page_template', 'elementor_header_footer');
update_post_meta($pid, '_elementor_page_settings', ['hide_title' => 'yes']);
update_option('show_on_front', 'page');
update_option('page_on_front', $pid);

/* UAE header + footer on the whole site */
foreach (['header' => 'type_header', 'footer' => 'type_footer'] as $k => $type) {
	$t = $data("omda-$k.json");
	$id = omda_el_post('elementor-hf', $t['title'], $t['content']);
	update_post_meta($id, 'ehf_template_type', $type);
	update_post_meta($id, 'ehf_target_include_locations', ['rule' => ['basic-global'], 'specific' => []]);
	update_post_meta($id, 'ehf_target_exclude_locations', []);
	update_post_meta($id, 'ehf_target_user_roles', ['all']);
}
update_option('hfe_compatibility_option', '1');
update_option('elementor_disable_color_schemes', 'yes');
update_option('elementor_disable_typography_schemes', 'yes');
flush_rewrite_rules();
echo "omda ok";
