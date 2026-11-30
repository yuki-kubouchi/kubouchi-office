# GA4問い合わせ獲得レポート仕様

## 必須イベント

| イベント | 送信タイミング | 主なパラメータ |
|---|---|---|
| phone_click | 電話リンクを押した時 | page_path, page_title, event_label |
| line_click | LINEリンクを押した時 | page_path, page_title, event_label |
| email_click | メールリンクを押した時 | page_path, page_title, event_label |
| contact_cta_click | #contactへのCTAを押した時 | page_path, page_title, event_label |
| form_start | フォームへ最初に入力した時 | page_path, page_title, event_label |
| form_submit | フォーム送信ボタンを押した時 | page_path, page_title, event_label |
| form_error | 必須項目等のブラウザ検証に失敗した時 | page_path, page_title, event_label |
| restaurant_diagnosis_complete | 飲食店簡易診断を完了した時 | page_path, event_label |
| residence_status_diagnosis_complete | 在留資格簡易診断を完了した時 | page_path, event_label |
| scroll_50, scroll_75, scroll_90 | ページスクロール深度到達時 | page_path, event_label |

## 隠しフィールド

- source_page
- landing_page
- referrer
- page_title
- submitted_at
- diagnosis_summary
- utm_source
- utm_medium
- utm_campaign
- utm_content
- utm_term

## エクスプロレーションレポート案

1. ページ別問い合わせ:
   - dimension: page_path
   - metrics: views, form_start, form_submit, phone_click, line_click
2. 広告経由問い合わせ:
   - dimension: utm_source, utm_medium, utm_campaign
   - metrics: sessions, form_submit
3. 診断から問い合わせ:
   - dimension: diagnosis_summary
   - metrics: restaurant_diagnosis_complete, residence_status_diagnosis_complete, form_submit
4. CTA別:
   - dimension: event_label
   - metrics: contact_cta_click, form_submit

## 成約管理

GA4だけで案件成約を自動記録しない。問い合わせ管理CSVまたはCRMと照合し、問い合わせ件数、契約件数、案件金額、成約率を営業単位で集計する。
