# 問い合わせ分類とフォローアップ運用

## 受付分類

| classification | 例 | 優先度 |
|---|---|---|
| urgent | 申請期限が1か月以内、契約・工事が直前 | 最高 |
| restaurant | 飲食店営業許可、深夜酒類、消防、風俗営業等 | 高 |
| visa | 更新・変更・認定証明書・永住・雇用・家族滞在 | 高 |
| pharmacy | 薬局開設、保険薬局指定、薬局関連許認可 | 高 |
| subsidy | 補助金・助成金の制度候補・申請資料 | 高 |
| inheritance | 相続、遺言、成年後見、相続人・戸籍 | 中 |
| antique | 古物商、ネット販売、営業所変更 | 中 |
| corporation | 設立、定款、登記、IT/DX | 中 |
| unclear | 何を相談すればよいかわからない | 標準 |

## 初回フォロー

営業日以内を目安に、電話またはメールで次を確認する。

1. 現在の状況
2. 希望時期
3. 希望連絡方法
4. 候補物件・所在地・在留資格等の基本情報
5. 提供できる資料
6. 専門家分担が必要な業務
7. 次回連絡日

## ステータス

- new
- first_contacted
- waiting_client
- document_check
- estimate_sent
- contracted
- in_progress
- submitted
- completed
- lost
- no_response

## 自動確認ルール

- 3営業日以内に返信がない場合：電話または希望連絡手段で確認
- 7営業日以内に資料未提出：資料一覧を再送
- 申請期限が近い：urgentとして優先順位を上げる
- 個人情報の送付先を変更する場合：本人確認と共有目的を記録する

## CRM項目

- date
- source_page
- utm_source/medium/campaign
- content_keyword
- diagnosis_summary
- category
- contact_type
- status
- preferred_contact
- estimated_value
- actual_value
- next_action
- notes
