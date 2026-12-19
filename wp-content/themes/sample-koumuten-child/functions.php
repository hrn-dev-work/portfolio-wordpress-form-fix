<?php
/**
 * サンプル工務店 子テーマ（架空）
 *
 * @package sample-koumuten-child
 */

// フォームの表に自動で <p> や <br> が入り、行の高さが崩れるのを止める。
add_filter( 'wpcf7_autop_or_not', '__return_false' );

add_action(
	'wp_enqueue_scripts',
	function () {
		$version = wp_get_theme()->get( 'Version' );

		wp_enqueue_style( 'sample-koumuten-child', get_stylesheet_uri(), array(), $version );

		// 確認画面は、お問い合わせフォームのあるページでだけ読み込む。
		if ( is_singular() && has_shortcode( (string) get_post()->post_content, 'contact-form-7' ) ) {
			wp_enqueue_script(
				'sample-koumuten-confirm',
				get_stylesheet_directory_uri() . '/assets/confirm.js',
				array(),
				$version,
				array( 'in_footer' => true )
			);
		}
	}
);
