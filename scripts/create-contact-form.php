<?php
/**
 * 検証用サイトに、お問い合わせフォーム（直した後の設定）とお問い合わせページを作る。
 * 実行：wp eval-file scripts/create-contact-form.php
 * データはすべて架空。本番サイトでは実行しない。
 *
 * @package sample-koumuten-child
 */

if ( ! class_exists( 'WPCF7_ContactForm' ) ) {
	WP_CLI::error( 'Contact Form 7 を有効にしてから実行してください。' );
}

$form_body   = file_get_contents( __DIR__ . '/../contact-form-7/form.txt' ); // phpcs:ignore WordPress.WP.AlternativeFunctions.file_get_contents_file_get_contents -- ローカルのファイルを読むだけ。
$site_domain = wp_parse_url( home_url(), PHP_URL_HOST );
$sender      = '[_site_title] <wordpress@' . $site_domain . '>';
$fields      = "お名前：[your-name]\nメール：[your-email]\n電話番号：[your-tel]\nご相談の種類：[your-type]\nご希望の連絡日：[your-date]\n\n[your-message]";

$form = WPCF7_ContactForm::get_template( array( 'locale' => 'ja' ) );
$form->set_title( 'お問い合わせ' );
$props = $form->get_properties();

$props['form'] = $form_body;

// お店宛て。送信元はサイトのドメインにし、お客様のアドレスは Reply-To に入れる。
$props['mail'] = array(
	'active'             => true,
	'subject'            => '[_site_title] お問い合わせがありました',
	'sender'             => $sender,
	'recipient'          => 'info@example.com',
	'body'               => $fields,
	'additional_headers' => 'Reply-To: [your-email]',
	'attachments'        => '',
	'use_html'           => false,
	'exclude_blank'      => false,
);

// お客様への自動返信。
$props['mail_2'] = array(
	'active'             => true,
	'subject'            => '[_site_title] お問い合わせありがとうございます',
	'sender'             => $sender,
	'recipient'          => '[your-email]',
	'body'               => "[your-name] 様\n\nお問い合わせありがとうございます。サンプル工務店（架空）です。\n担当者より2営業日以内にご連絡いたします。\n\n--- お問い合わせ内容 ---\n" . $fields . "\n\n--\nサンプル工務店（架空）\nこのメールは送信専用です。ご返信はお問い合わせ窓口（info@example.com）へ届きます。",
	'additional_headers' => 'Reply-To: info@example.com',
	'attachments'        => '',
	'use_html'           => false,
	'exclude_blank'      => false,
);

$props['messages'] = array_merge(
	$props['messages'],
	array(
		'mail_sent_ok'     => 'お問い合わせを送信しました。ありがとうございます。',
		'mail_sent_ng'     => '送信できませんでした。お手数ですが、お電話でご連絡ください。',
		'validation_error' => '入力内容に誤りがあります。確認してください。',
		'invalid_required' => 'この項目は必須です。',
		'invalid_email'    => 'メールアドレスの形が正しくありません。',
		'invalid_tel'      => '電話番号の形が正しくありません。',
		'invalid_date'     => '日付の形が正しくありません。',
		'date_too_early'   => '今日以降の日付を選んでください。',
		'accept_terms'     => '個人情報の取り扱いへの同意が必要です。',
	)
);

$form->set_properties( $props );
$form_id = $form->save();

$page_id = wp_insert_post(
	array(
		'post_type'    => 'page',
		'post_status'  => 'publish',
		'post_title'   => 'お問い合わせ',
		'post_content' => '<!-- wp:paragraph --><p>家づくり・リフォームのご相談はこちらからどうぞ。2営業日以内にご連絡します。</p><!-- /wp:paragraph -->'
			. '<!-- wp:shortcode -->[contact-form-7 id="' . wpcf7_contact_form( $form_id )->hash() . '" title="お問い合わせ"]<!-- /wp:shortcode -->',
	)
);

WP_CLI::success( "フォーム（ID {$form_id}）とお問い合わせページ（ID {$page_id}）を作りました。" );
