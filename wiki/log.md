# 更新・インジェストログ（wiki/log.md）

[総合索引](/wiki/index.md) | [情報元URL台帳](/raw/urls.md)

---

## 2026-12-17 — LLM Wiki ハーネス初期構築・初回インジェスト
- **取り込みソース**:
  - `SRC-001`: AUTOMATON 運営編 前編（2017-07-11）→ `raw/articles/SRC-001_automaton_20170711.md`
  - `SRC-002`: AUTOMATON 運営編 後編（2017-07-12）→ `raw/articles/SRC-002_automaton_20170712.md`
  - `LOCAL-001`: `/Users/ayuhanakamura/Desktop/SHI-G/` ローカルアーカイブ（2014〜2026年）
- **構築内容**:
  - ハーネス定義（`SCHEMA.md`）、テンプレート4種（`templates/`）、URL台帳（`raw/urls.md`）を整備。
  - 編年体：`wiki/years/1999.md` 〜 `2026.md`（全28年・年次→月次構造）を作成。
  - 紀伝体：`wiki/people/`（11名）、`wiki/events/`（7大会）、`wiki/orgs/`（2組織）を作成し、編年体と相互リンク。
  - 総合索引 `wiki/index.md` を生成。

## 2026-12-17 — Smashlog・おくまり日記・恋心はグリーディー旅日記のインジェスト
- **取り込みソース**:
  - `SRC-003`: Smashlog「大会・イベント」全77記事一覧（2018〜2020）→ `raw/articles/SRC-003_smashlog_events_index.md`
  - `SRC-004`: AUTOMATON「Smashlog事実上の終了」（2020-10-09）→ `raw/articles/SRC-004_automaton_20201009_smashlog.md`
  - `SRC-005`: おくまり日記（2006〜2009年オフライン記録・検索確認、直接HTTPは403制限）→ `raw/articles/SRC-005_okumari_diary_summary.md`
  - `SRC-006`: 恋心はグリーディー（アユハ著・Apex2013〜2015 / Genesis3〜6旅日記）→ `raw/articles/SRC-006_koigokoro_travel_diaries.md`
- **更新・新規作成**:
  - 編年体更新：`wiki/years/2008.md`, `2013.md`, `2018.md`, `2019.md`, `2020.md`
  - 紀伝体新規：`wiki/orgs/Smashlog.md`, `wiki/events/闘龍門.md`, `wiki/events/西武撃.md`, `wiki/events/VOYAGE.md`
  - 索引更新：`wiki/index.md`, `raw/urls.md`

## 2026-12-17 — 恋心はグリーディー全52ページ・おくマリ日記全181記事・スマコム/JackGarden反映
- **恋心はグリーディー**: Apex2013〜2015 / Genesis3〜6 の全7シリーズ・計52ページ（約840KB）の全文を `raw/articles/diaries/` に保管し、該当する年次ページ（2013〜2019）へ紐付け。
- **おくマリ日記**: 共有ブラウザ経由で「スマブラ」カテゴリ全10ページ・181記事（2006〜2009年）を取得し `raw/articles/SRC-005_okumari_diary_summary.md` に保管。`wiki/years/2006.md` 〜 `2009.md` へ反映。
- **紀伝体新規作成**: `wiki/events/関西ランキングバトル_ケツバト.md`, `wiki/orgs/スマコム.md`, `wiki/orgs/JackGarden.md`。
- **索引更新**: `wiki/index.md`, `raw/urls.md`。

## 2026-12-17 — YouTube「Smash Documentary series」（全17本）文字起こし・インジェスト
- **取り込みソース**:
  - `SRC-007`: YouTubeプレイリスト「Smash Documentary series」（Ep1〜Ep17、全17本・計約75,000文字の日本語文字起こし）→ `raw/videos/smash_documentary/`
- **更新・新規作成**:
  - 編年体更新：`wiki/years/2008.md`, `2011.md`, `2014.md`, `2017.md`, `2018.md`, `2019.md`, `2020.md`, `2021.md`, `2022.md`, `2023.md`
  - 紀伝体新規：`wiki/events/篝火.md`, `wiki/events/タミスマ_スマメイト.md`, `wiki/people/ザクレイ.md`, `wiki/people/しゅーとん.md`, `wiki/people/あcola.md`, `wiki/people/らない.md`
  - 索引更新：`wiki/index.md`, `raw/urls.md`

## 2026-12-17 — 連合オフ3（2003年3月・熱海）SmashWiki結果のインジェスト
- **取り込みソース**: `SRC-008`（SmashWiki: Japan United Smash Festa Round-Robin 3）→ `raw/articles/SRC-008_ssbwiki_rengo_off_3.md`
- **更新・新規作成**:
  - 編年体更新：`wiki/years/2003.md`（3月28〜31日 連合オフ3）
  - 紀伝体新規：`wiki/events/連合オフ.md`, `wiki/people/Captain_Jack.md`, `wiki/people/9B.md`, `wiki/people/まさし.md`, `wiki/people/アニキ.md`
  - 索引更新：`wiki/index.md`, `raw/urls.md`

## 2026-12-17 — PGR v1〜v5（Panda Global Rankings）のインジェスト
- **取り込みソース**: `SRC-009`（SmashWiki: PGR v1〜v5 全5ページ）→ `raw/articles/pgr/`
- **更新・新規作成**:
  - 紀伝体新規：`wiki/orgs/PGR.md`（算出手法・TTS変遷・運営/パネリスト・日本シーンとの関わり）
  - 編年体更新：`wiki/years/2016.md`, `2017.md`, `2018.md`
  - 索引更新：`wiki/index.md`, `raw/urls.md`

## 2026-12-17 — アユハの記憶・追補による歴史詳細の加筆
- **更新・新規作成**:
  - ハーネス更新：`SCHEMA.md`（ゲーム内テクニック用語の除外ルール・出典非公開記憶の扱い）
  - 紀伝体新規：`wiki/events/ヌマブラ.md`, `wiki/events/スマバト.md`
  - 編年体加筆：`wiki/years/2005.md`, `2007.md`, `2008.md`, `2009.md`, `2010.md`, `2011.md`, `2012.md`, `2013.md`, `2014.md`
  - 索引更新：`wiki/index.md`

## 2026-12-17 — アユハの記憶・追補によるSP期コミュニティ史の加筆
- **更新**: `wiki/years/2019.md`（ピチューショック）、`2020.md`（宅オン文化）、`2021.md`（3スト5分ルール論争）、`2022.md`（フランス部屋 / French Dimension）

## 2026-12-17 — アユハの記憶・追補による文化・サイト・派閥・対策エピソードの大幅拡充
- **ハーネス更新**: `SCHEMA.md`（「ゲーム内テクニック」以外の地域習慣・派閥・キャラ窓・サイト・対策エピソード等を幅広く収録する方針を明文化）
- **紀伝体新規**: `wiki/orgs/スマブラーズガーデン.md`, `wiki/orgs/キャラ窓と派閥.md`, `wiki/orgs/コミュニティ文化と習慣.md`
- **紀伝体・編年体更新**: `JackGarden.md`（シークレットオーダー語源）, `スマコム.md`（2014年第二スマコム閉鎖とTwitter進出）, `タミスマ_スマメイト.md`, `及川名人.md`, `9B.md`, `アユハ.md`, `2014.md`, `2026.md`
- **索引更新**: `wiki/index.md`

## 2026-12-18 — 系譜方針の明文化・黎明期文化とシリーズ代表用語の拡充（記憶・追補）
- **ハーネス・入口更新**: `SCHEMA.md`, `README.md`, `wiki/index.md`（X→for→SP系譜中心・DX/64分岐の明記、年代逆算配置、シリーズ代表用語の例外収録ルール）
- **紀伝体新規**: `wiki/orgs/シリーズ代表用語.md`（及川コン、後隙・前隙、絶、絶空、ベクトル変更、Wombo Combo）
- **紀伝体拡充**: `wiki/orgs/スマブラーズガーデン.md`（知のXMS・技のSBG・頂・スマブラ部・肉斬骨断）、`wiki/orgs/コミュニティ文化と習慣.md`（A/Bクラス、対面式、ホントの最終決戦、紳士プレイ、ジェントルメン、クズる、人間テトリス、本名総当たり、ミラースマブラ、ドンキーアドベンチャー、作業、ふむふむなるほどです、まぁまぁじゃない？、投げ連するなとは言いませんよ等）
- **編年体更新**: `wiki/years/1999.md`, `2001.md`, `2002.md`

## 2026-12-18 — スマブラX期（2008〜2013年頃）のオンライン・ニコニコ文化・鶯谷勢・パペピア・ヌマブラ関連の拡充（記憶・追補）
- **紀伝体新規**: `wiki/orgs/鶯谷勢.md`, `wiki/orgs/スマブラX期のオンラインとニコニコ文化.md`, `wiki/people/パペピア.md`
- **紀伝体・編年体拡充**: `wiki/events/ヌマブラ.md`, `wiki/orgs/コミュニティ文化と習慣.md`, `wiki/years/2008.md`
- **索引更新**: `wiki/index.md`

## 2026-12-18 — パペピア氏のプロフィール・功績（あばだんご・うめき両氏の勧誘）を追記
- **更新**: `wiki/people/パペピア.md`, `wiki/people/あばだんご.md`, `wiki/people/うめき.md`

## 2026-12-18 — 勘左衛門の戯事録（スマブラカテゴリ319記事）インジェスト・宅オフの系譜新設
- **取り込みソース**: `SRC-010`（勘左衛門の戯事録）
- **更新・新規作成**:
  - 紀伝体新規：`wiki/orgs/宅オフの系譜.md`（ルート宅・麺屋こうじ、ボリ宅、たまにゃそ宅、あいば・からあげ宅、SINナナキ宅、IKKI宅、9B宅等）
  - 紀伝体・編年体更新：`wiki/events/ヌマブラ.md`（全開催履歴）、`wiki/years/2012.md`, `2023.md`
  - 索引・サイドバー更新：`wiki/index.md`, `_sidebar.md`, `raw/urls.md`

## 2026-12-18 — SRBT（活躍プレイヤー・試合動画URL）・勘左衛門・2010〜2011年大会事件史の詳述
- **紀伝体新規**: `wiki/events/SRBT.md`（SRBT[0-1]〜[1-5]の結果・活躍プレイヤー・YouTube動画URL一覧）、`wiki/people/勘左衛門.md`（敏腕大会スタッフとしての歩み・大会歴コメント欄含む）
- **編年体更新**: `wiki/years/2010.md`, `2011.md`
- **索引・サイドバー更新**: `wiki/index.md`, `_sidebar.md`

## 2026-12-18 — カリスマ・SRT動画/メタナイト禁止議論・Apex2013・勘左衛門スタッフ復帰記録の反映
- **紀伝体新規**: `wiki/events/カリスマ.md`（中部レシオ制3on3文化・第5回カリスマ等）
- **紀伝体・編年体拡充**: `Sun_Rise_Tournament.md`（SRT動画プレイリスト3本・海外メタナイト禁止議論）、`Apex.md`（日本とのスポンサー構造差）、`勘左衛門.md`（2012 SRT一時引退→2014復帰・運営観）、`2012.md`, `2014.md`
- **索引・サイドバー更新**: `wiki/index.md`, `_sidebar.md`

## 2026-12-18 — eSR事件・第23回ウメブラ配信機材導入・闘会議/EVO Japan/地方大会・SINナナキ宅の詳述
- **紀伝体新規**: `wiki/events/闘会議_EVOJapan.md`, `wiki/events/地方大会_修羅ブラ_ヒロスマ.md`
- **紀伝体・編年体拡充**: `ウメブラ.md`（第23回ビデオカメラ・ミキサー導入）, `宅オフの系譜.md`（SINナナキ宅詳細）, `2016.md`（eSR事件とスタッフ陣への打撃）
- **索引・サイドバー更新**: `wiki/index.md`, `_sidebar.md`

## 2026-12-18 — 大会運営ツール（Challonge→smash.gg→start.gg）・スイスドロー・EVO 2015カスタム技経緯の記録
- **紀伝体新規**: `wiki/orgs/大会運営ツールとルール変遷.md`
- **紀伝体・編年体更新**: `wiki/events/EVO.md`, `wiki/years/2015.md`
- **索引・サイドバー更新**: `wiki/index.md`, `_sidebar.md`

## 2026-12-18 — piosuma.blog.jp全190記事（ウメブラ歴代参加者数・会場推移）・第13回ウメブラ・GL2460HM購入記録の反映
- **取り込みソース**: `SRC-011`（piosuma.blog.jp 過去190記事）, `SRC-010`（p=15）
- **更新**: `wiki/events/ウメブラ.md`（歴代参加者数・会場推移表）, `wiki/years/2014.md`（GL2460HM 20台購入）, `wiki/years/2015.md`（第13回ウメブラ）, `raw/urls.md`

## 2026-12-18 — 勘左衛門BenQ24台購入・第8回ウメブラ感想・2on2ニコニコプレミアムファイトの追記
- **更新**: `wiki/people/勘左衛門.md`, `wiki/years/2014.md`, `wiki/orgs/宅オフの系譜.md`

## 2026-12-18 — 宅オフの一般形態・SINナナキ宅（新ナナキ宅）・たけら宅・にえとの宅の追記
- **取り込みソース**: `SRC-012`（新ナナキ宅オフ）
- **更新**: `wiki/orgs/宅オフの系譜.md`, `raw/urls.md`

## 2026-12-18 — にえとの宅ブログ（にえとのあかぶち宅・スマ宿オフルール等）のローカル反映
- **取り込みソース**: `SRC-013`（にえとのブログ「気合で何とかなる」全37記事）
- **更新**: `wiki/orgs/宅オフの系譜.md`, `raw/urls.md`（※GitHub未プッシュ・待機中）

## 2026-12-18 — 編年体・紀伝体構造のリファクタリング（紀伝4軸化・時代別グルーピング）
- **構造最適化**: `wiki/orgs/` から文化・宅オフ・運営史・代表用語の7ページを新設の `wiki/culture/` へ分離し、紀伝体を「人物 / 大会・イベント / 組織・メディア・サイト / 文化・宅オフ・運営史」の4軸へ再編。
- **索引・サイドバー**: `wiki/index.md` と `_sidebar.md` の編年体（1999〜2026）を6つの時代区分でグルーピング。（※GitHub未プッシュ・待機中）

## 2026-12-18 — ウメブラ運営（宅オフ寄合文化・ナナキ/からあげ/あいば）＆なまーた氏・SHIG実況マニュアル反映
- **取り込みソース**: `SRC-014`（SHIG向け 大会実況マニュアル Est. 2015年2月）
- **更新**: `wiki/events/ウメブラ.md`, `wiki/culture/宅オフの系譜.md`, `wiki/years/2015.md`, `raw/urls.md`（※GitHub未プッシュ・待機中）

## 2026-12-18 — for期コミュニティ文化（0回戦敗退・リザルト画像・pop-off・ハメ技研究所・猿ブラ）の追記（記憶・追補）
- **更新**: `wiki/culture/コミュニティ文化と習慣.md`, `wiki/years/2014.md`（※GitHub未プッシュ・待機中）

## 2026-12-18 — for期用語補完（真央ダンス・よっしゃキャン・レート詐欺・ツイート割引等）＆だりもこ氏カメラ文化の追記
- **取り込みソース**: `SRC-015`（https://darimoko.smugmug.com/ ）、アユハ記憶・追補
- **更新**: `wiki/culture/コミュニティ文化と習慣.md`, `wiki/years/2018.md`, `wiki/events/ウメブラ.md`, `raw/urls.md`（※GitHub未プッシュ・待機中）

## 2026-12-18 — アユハブログ主要4論考（勝者側決勝・JM2019・2019参加者限界の壁・2026コミュニティ力）の反映
- **取り込みソース**: `SRC-016`（恋心は超グリーディ 4記事）
- **更新**: `wiki/culture/コミュニティ文化と習慣.md`, `wiki/years/2016.md`, `2019.md`, `2026.md`, `wiki/events/篝火.md`, `raw/urls.md`（※GitHub未プッシュ・待機中）

## 2026-12-18 — SP期コミュニティ文化（メガボルトJAPAN・EGS・旅途愉快・チームビンゴ等）の追記（記憶・追補）
- **更新**: `wiki/orgs/配信クルー.md`（East Geek Smash追記）, `wiki/culture/コミュニティ文化と習慣.md`, `wiki/years/2022.md`, `2024.md`（※GitHub未プッシュ・待機中）

## 2026-12-18 — 配信クルー4団体（VGBC/無明遊者/ぷらずま/Westerlies Gaming）＆ban-steve「多数決は危険です」・おやすみマクロ追記
- **更新**: `wiki/orgs/配信クルー.md`（VGBC/VGBC Japan、無明遊者、ぷらずま、Westerlies Gaming追記）, `wiki/culture/コミュニティ文化と習慣.md`（ban-steveと「多数決は危険です」、おやすみマクロ追記）（※GitHub未プッシュ・待機中）

## 2026-12-18 — MindSeek/AuraSphere除外・EVO Japan 2020詳細・篝火（経緯・歴代優勝者・影響）大幅拡充
- **更新**: `wiki/years/2020.md`, `wiki/index.md`, `wiki/people/アユハ.md`（MindSeek/AuraSphere削除、EVO Japan 2020追記）, `wiki/events/闘会議_EVOJapan.md`, `wiki/events/篝火.md`（創設経緯・運営体制・歴代優勝者#1〜#16・シーンへの影響）（※GitHub未プッシュ・待機中）

## 2026-12-18 — 独立ページ2件新設（日本のランキングとシード／日本の社会情勢とスマブラ史）
- **新規作成**: `wiki/culture/日本のランキングとシード.md`（PGR/PGRU/UltRank/LumiRank・JPR/JJPR/SPSP・シード・キャラランク史）, `wiki/culture/日本の社会情勢とスマブラ史.md`（1999〜2023年のインフラ・SNS・eスポーツ・コロナ禍の変遷）
- **索引・サイドバー更新**: `_sidebar.md`, `wiki/index.md`（※GitHub未プッシュ・待機中）

## 2026-12-18 — スマサー文化（スマサー合宿・スマサーリーグ）＆2020年以降の「宅オフ→平日大会・スマサー」役割移行を追記
- **更新**: `wiki/culture/コミュニティ文化と習慣.md`, `wiki/culture/宅オフの系譜.md`, `wiki/culture/日本の社会情勢とスマブラ史.md`（※GitHub未プッシュ・待機中）

## 2026-12-18 — スマ納め（Smash Awesome!）＆平日大会の系譜（SUMABATO×CYCLOPS・闘龍門・スマパ！）を追記
- **更新**: `wiki/culture/コミュニティ文化と習慣.md`, `wiki/culture/宅オフの系譜.md`（※GitHub未プッシュ・待機中）

## 2026-12-18 — 日本の社会情勢にSkype/LINE/Discord・JeSU発足（会場確保の変化）・日本eスポーツアワードを追記
- **更新**: `wiki/culture/日本の社会情勢とスマブラ史.md`（※GitHub未プッシュ・待機中）

## 2026-12-18 — ジオシティーズ・Infoseek・新旧スマコム消滅による一次情報喪失（Cho氏口伝）を追記
- **更新**: `wiki/culture/日本の社会情勢とスマブラ史.md`（※GitHub未プッシュ・待機中）

## 2026-12-18 — スマブラX期（2008〜2010年頃）の2ch・したらば・まとめWiki議論文化を掘り起こし追記
- **更新**: `wiki/culture/スマブラX期のオンラインとニコニコ文化.md`（※GitHub未プッシュ・待機中）

## 2026-12-18 — 初代スマコム管理人・うし氏（@ushi34123129）X連投15本（誕生〜2010年5月閉鎖経緯）を反映
- **取り込みソース**: `SRC-017`
- **更新**: `wiki/orgs/スマコム.md`, `raw/urls.md`（※GitHub未プッシュ・待機中）

## 2026-12-18 — モバゲータウンのスマブラサークル・スマコムイントネーション・README謝辞追記
- **更新**: `wiki/culture/スマブラX期のオンラインとニコニコ文化.md`, `wiki/orgs/スマコム.md`, `README.md`

## 2026-12-19 — SHIGチャンネル（@SHIGaming）人気動画上位60本の傾向を大会・年次・プレイヤー各ページへ反映
- **更新**: `wiki/orgs/配信クルー.md`, `wiki/events/ウメブラ.md`, `wiki/events/スマバト.md`, `wiki/years/2018.md`, `wiki/years/2019.md`, `wiki/people/ザクレイ.md`, `wiki/people/あばだんご.md`, `wiki/people/しゅーとん.md`（※GitHub未プッシュ・待機中）

## 2026-12-19 — numaburamovieチャンネル（全440本）の収録大会内訳・アーカイブ情報を反映
- **更新**: `wiki/orgs/配信クルー.md`, `wiki/events/ヌマブラ.md`（※GitHub未プッシュ・待機中）

## 2026-12-19 — numaburamovie管理者（勘左衛門氏）追記＆東日本大震災中止大会をSRTへ修正
- **更新**: `wiki/orgs/配信クルー.md`, `wiki/events/ヌマブラ.md`, `wiki/culture/日本の社会情勢とスマブラ史.md`（※GitHub未プッシュ・待機中）

## 2026-12-19 — numaburamovie主要動画URL紐付け（M2K崖下往復反則・RAIN vs 9B転倒決着・2012 SRT告知PV・分割UP背景等）
- **更新**: `wiki/events/Sun_Rise_Tournament.md`, `wiki/orgs/配信クルー.md`（※GitHub未プッシュ・待機中）

## 2026-12-19 — SRT Rehearsal（2010年冬）とSRT本番（2011年3月予定→2012年8月）の分離・PV/GF動画・ヌマブラ手撮りチャンネル追記
- **更新**: `wiki/events/Sun_Rise_Tournament.md`, `wiki/events/ヌマブラ.md`（※GitHub未プッシュ・待機中）

## 2026-12-19 — 人物ページ2件新設（IKKI・ナナキ）＆各ページからの相互リンク追加
- **新規作成**: `wiki/people/IKKI.md`, `wiki/people/ナナキ.md`
- **更新**: `_sidebar.md`, `wiki/index.md`, `wiki/events/ウメブラ.md`, `wiki/events/連合オフ.md`, `wiki/orgs/スマコム.md`（※GitHub未プッシュ・待機中）

## 2026-12-19 — 表記訂正（SRBT＝Smash Ranking Battle Tokyo／RAIN表記と語源）
- **更新**: `wiki/events/SRBT.md`, `wiki/people/Rain.md`, `_sidebar.md`, `wiki/index.md`（※GitHub未プッシュ・待機中）

## 2026-12-19 — IKKI氏ウェブアーカイブ掘り起こし史料（2002〜2010年・全6シート）を反映
- **取り込みソース**: `SRC-018`（スマブラ史料_大会・オフ会全履歴 2002〜2010年）
- **更新**: `raw/urls.md`, `wiki/people/IKKI.md`, `wiki/events/関西ランキングバトル_ケツバト.md`, `wiki/culture/宅オフの系譜.md`, `wiki/years/2002.md`, `2004.md`, `2005.md`, `2006.md`, `2007.md`（※GitHub未プッシュ・待機中）

## 2026-12-19 — README謝辞にIKKIさん・IKKIさんグループ追記＆SRC-018最新更新差分を反映
- **更新**: `README.md`, `wiki/events/関西ランキングバトル_ケツバト.md`, `raw/urls.md`（※GitHub未プッシュ・待機中）

## 2026-12-21 — 『mixiとスマブラコミュニティの時代 レポート』（cho氏取得・たいら氏作成）を反映
- **取り込みソース**: `SRC-019`（`raw/notes/SRC-019_mixi_report_cho.pdf`、原本非公開・要約のみ収録）
- **新規作成**: `wiki/orgs/mixi.md`（2004〜2019年の時期別・シリーズ別の動きを網羅）
- **更新**: `raw/urls.md`, `_sidebar.md`, `wiki/index.md`, `wiki/culture/日本の社会情勢とスマブラ史.md`, `README.md`（謝辞にchoさん・たいらさん追記）（※GitHub未プッシュ・待機中）

## 2026-12-21 — 運営史「参加費と大会運営費の変遷」ページ新設（会場費マルサスの法則・Apex料金確認・黒字化問題史）
- **新規作成**: `wiki/culture/参加費と大会運営費の変遷.md`
- **更新**: `_sidebar.md`, `wiki/index.md`, `wiki/events/ウメブラ.md`（※GitHub未プッシュ・待機中）

## 2026-12-21 — 64期（DX発売前）関西・関東宅オフ交流（サムス氏証言）を追記
- **更新**: `wiki/culture/宅オフの系譜.md`, `wiki/years/2000.md`, `wiki/people/Captain_Jack.md`（※GitHub未プッシュ・待機中）

## 2026-12-21 — cho氏証言（関東DX初期ウィンターズバトル・実況初導入／2001年プレミアムファイト茶マリ）を追記
- **更新**: `wiki/years/2001.md`, `wiki/years/2002.md`, `wiki/people/9B.md`（※GitHub未プッシュ・待機中）

## 2026-12-22 — ナナキ氏証言（スペースワールド'99スマブラ名人・ピカービィ・けろぴー・蕎麦宅/ウナージュ宅）を反映
- **更新**: `wiki/people/及川名人.md`, `wiki/culture/宅オフの系譜.md`, `wiki/years/2000.md`, `wiki/people/ナナキ.md`（※GitHub未プッシュ・待機中）

## 2026-12-22 — favicon設定（鮎アイコン）＆2001年64→DX移行期のシーン拡大・世代交代・先行プレイの噂を追記
- **更新**: `index.html`, `favicon.png`, `wiki/years/2001.md`（※GitHub未プッシュ・待機中）

## 2026-12-22 — 2020年北米シーンの大規模キャンセル騒動とCoC team機能不全を追記
- **更新**: `wiki/years/2020.md`（※GitHub未プッシュ・待機中）

## 2026-12-22 — 単独ページ「過去の炎上事件と教訓」新設（eSR事件・2020年北米大規模キャンセル＆日米繋がり喪失）
- **新規作成**: `wiki/culture/過去の炎上事件と教訓.md`
- **更新**: `_sidebar.md`, `wiki/index.md`, `wiki/years/2020.md`（※GitHub未プッシュ・待機中）

## 2026-12-22 — 「茶マリ」表記統一＆SRC-018大幅更新差分（1999〜2002年大会・もこ宅オフ・IKKI宅表記整合）を反映
- **更新**: `raw/urls.md`, `wiki/years/2000.md`, `2001.md`, `2002.md`, `wiki/culture/宅オフの系譜.md`（※GitHub未プッシュ・待機中）

## 2026-12-22 — SRC-018『年代別トレンド＆名場面年表』（第1〜5期・遊び/他ゲー/名場面/事件簿・主要参加者）を完全反映
- **更新**: `wiki/culture/宅オフの系譜.md`（※GitHub未プッシュ・待機中）

## 2026-12-22 — 大会運営ツール「Tio / Tio Pro」（Apex 2012/2013・SRBT 2012）を追記
- **更新**: `wiki/culture/大会運営ツールとルール変遷.md`, `wiki/events/SRBT.md`（※GitHub未プッシュ・待機中）

## 2026-12-22 — ルール史に日米ステージルール差異（X期3ステ vs Starter/Counterpick〜Wii U期不一致）を追記
- **更新**: `wiki/culture/大会運営ツールとルール変遷.md`（※GitHub未プッシュ・待機中）

## 2026-12-22 — Bo1〜Bo5変遷・ウメブラ予選ダブルエリミ化（あばだんご氏意見）・SP期日米ステージ接近を追記
- **更新**: `wiki/culture/大会運営ツールとルール変遷.md`, `wiki/years/2010.md`, `2012.md`, `2017.md`, `2019.md`, `2020.md`（※GitHub未プッシュ・待機中）

## 2026-12-24 — けろぴー・ピカービィ両氏 64〜DX期証言（IKKI氏聴き取り / SRC-020）を反映＆謝辞追記
- **取り込みソース**: `SRC-020`（`raw/notes/SRC-020_keropi_pikarby_testimony.md`）
- **更新**: `raw/urls.md`, `README.md`（謝辞にけろぴーさん・ピカービィさん追記）, `wiki/culture/宅オフの系譜.md`（四街道組・ドリキャス接続・XMS/スマブラ部・ウナージュ西船橋移住・二つ名持ち強豪等）, `wiki/events/連合オフ.md`（サンダース氏主催の第1回連オフ起源・東西初対面等）（※GitHub未プッシュ・待機中）

## 2026-12-24 — IKKI氏ログ解析（2005年DX文化祭・2006年第1回ケツバト運営詳細＆DE輸入背景）を反映
- **更新**: `wiki/events/関西ランキングバトル_ケツバト.md`, `wiki/culture/大会運営ツールとルール変遷.md`（※GitHub未プッシュ・待機中）

## 2026-12-24 — 時代の温度感・補足（DX＝関西の時代／2009〜2010年関東オフ一時途絶ヒント／2014年改造スマブラとDan Salvato）を追記
- **更新**: `wiki/events/関西ランキングバトル_ケツバト.md`, `SCHEMA.md`, `wiki/years/2014.md`（※GitHub未プッシュ・待機中）

## 2026-12-24 — けろぴー・ピカービィ両氏証言（SRC-020）を編年体（1999〜2002年）へ逆算配置・追記
- **更新**: `wiki/years/1999.md`, `2000.md`, `2001.md`, `2002.md`（※GitHub未プッシュ・待機中）

## 2026-12-24 — 直近の紀伝体追加分（mixi・DE報告・ケツバト運営・参加費変遷・JeSU発足・黒字化決着）を編年体へ同期
- **更新**: `wiki/years/2004.md`, `2005.md`, `2006.md`, `2015.md`, `2018.md`, `2023.md`

## 2026-12-24 — 「9B&マータン宅」（大阪・住道 / 2010〜2018年頃・M2K/Vinnie来訪・SP調整班による消滅）を追記
- **更新**: `wiki/culture/宅オフの系譜.md`, `wiki/people/9B.md`, `wiki/years/2018.md`（※GitHub未プッシュ・待機中）

## 2026-12-24 — 関東・関西「宅オフ＆大会 家系図」（Mermaid）を新設＆Docsify Mermaid対応
- **更新**: `wiki/culture/宅オフの系譜.md`, `index.html`（※GitHub未プッシュ・待機中）

## 2026-12-24 — SINナナキ宅の開始時期（2012年末・Apex2013観戦）・鶯谷勢系譜・一軒家2F（後光・エムカイ）を反映
- **更新**: `wiki/culture/宅オフの系譜.md`, `wiki/people/ナナキ.md`（※GitHub未プッシュ・待機中）

## 2026-12-24 — 家系図精密化（たけら宅→闘龍門／ウメブラ・SHIG→スマパ!→EGS・篝火／スマ王・スマサー別枠）＆そんぐん氏ブログ（SRC-021）反映
- **取り込みソース**: `SRC-021`
- **更新**: `wiki/culture/宅オフの系譜.md`, `raw/urls.md`, `wiki/years/2016.md`（※GitHub未プッシュ・待機中）

## 2026-12-26 — からあげ氏口伝（からあげ宅→からいば宅・ダブルス優先・初図面/スタッフリクルート・2017年SSC遠征）を反映＆謝辞追記
- **更新**: `wiki/culture/宅オフの系譜.md`, `README.md`（※GitHub未プッシュ・待機中）

## 2026-12-26 — 単独ページ「日本勢の海外遠征史」新設（2002年MLG〜GENESIS 2ブリンスタ〜2015大遠征時代〜2016-2019主要海外大会）
- **取り込みソース**: `SRC-022`（米国スマブラドキュメンタリー URL保存）
- **新規作成**: `wiki/culture/日本勢の海外遠征史.md`
- **更新**: `raw/urls.md`, `_sidebar.md`, `wiki/index.md`, `wiki/culture/index.md`（※GitHub未プッシュ・待機中）

## 2026-12-26 — Apex2010ブルードコール・Apex2012日本勢最強＆ダブルスMK禁止・2014年SKTAR 3（9B優勝＆賞金返還）・Civil War TTS比較を追記
- **更新**: `wiki/culture/日本勢の海外遠征史.md`, `wiki/people/9B.md`, `wiki/years/2010.md`, `2012.md`, `2014.md`（※GitHub未プッシュ・待機中）

## 2026-12-26 — MLG補足・Apex2010遠征メンバー/動画/Subway・日本発祥「崖捕まり回数制限」・Apex2012「OCEAN Moment」＆2011.md重複削除を反映
- **更新**: `wiki/culture/日本勢の海外遠征史.md`, `wiki/years/2010.md`, `2011.md`, `2012.md`（※GitHub未プッシュ・待機中）

## 2026-12-26 — 格ゲー移行・厭戦気分、RAIN宅→SRBT、平和島勢＆とき◯荘（MOV・犬千代）、Apex2013(Dan Salvato)・Apex2015ホテル崩壊、ウメブラFAT 2Day・闘会議GP舞台裏を追記
- **更新**: `wiki/culture/日本の社会情勢とスマブラ史.md`, `wiki/culture/宅オフの系譜.md`, `wiki/culture/日本勢の海外遠征史.md`, `wiki/events/闘会議_EVOJapan.md`, `wiki/events/ウメブラ.md`, `wiki/years/2013.md`, `2014.md`, `2015.md`（※GitHub未プッシュ・待機中）

## 2026-12-26 — スプラトゥーン1発売の衝撃・Genesis3(らないvsZeRo)・2017年SGC(パク・セジュン/Brood優勝)・Frostbite2017(Vayseth/つー)を追記
- **更新**: `wiki/culture/日本の社会情勢とスマブラ史.md`, `wiki/culture/日本勢の海外遠征史.md`, `wiki/years/2015.md`, `2016.md`, `2017.md`（※GitHub未プッシュ・待機中）

## 2026-12-26 — ウメブラFINAL 400万赤字・令和トーナメント設立経緯・2019大江戸温泉2on2・2022 SWT中止・2023アメリカeスポーツの冬（TSM/FTX）を追記
- **更新**: `wiki/years/2018.md`, `2019.md`, `2022.md`, `2023.md`, `wiki/culture/日本の社会情勢とスマブラ史.md`（※GitHub未プッシュ・待機中）

## 2026-12-26 — 「過去の炎上事件と教訓」に2022年SWT中止・Panda Global騒動と日本の教訓を追記
- **更新**: `wiki/culture/過去の炎上事件と教訓.md`, `wiki/years/2022.md`（※GitHub未プッシュ・待機中）

## 2026-12-26 — 配信クルー詳細拡充（SHIGメンバー・設立時ノウハウ・世代／EGS 2019年設立・月ロゴ・メンバー／VGBC Japan・わっち2018年12月加入／MNZ-P）
- **更新**: `wiki/orgs/配信クルー.md`

## 2026-12-26 — SHIG「宇宙のしみたけ」エピソードを追記
- **更新**: `wiki/orgs/配信クルー.md`（※GitHub未プッシュ・待機中）

## 2026-12-26 — 2018年頃の特殊な遊び「デデデラン」（オフ大会動画URL・高難易度/完走不明）を追記
- **更新**: `wiki/culture/コミュニティ文化と習慣.md`, `wiki/years/2018.md`（※GitHub未プッシュ・待機中）

## 2026-12-26 — 配信クルー冒頭に大会ライブ配信の歴史・SHIG以降の標準化・大会運営×配信分業モデルを追記
- **更新**: `wiki/orgs/配信クルー.md`（※GitHub未プッシュ・待機中）

## 2026-12-26 — SHIGにゆい（yui）氏・なまーた氏公式用語導入を追記＆2023年にスマクラ（EGS vs SHIG）を追記
- **更新**: `wiki/orgs/配信クルー.md`, `wiki/years/2023.md`

## 2026-12-31 — パペピア氏証言（くまオフ×DX合同大会・32〜48人＝大規模感・2006-2007関東DX空白期・パペピア宅/カイト宅・関西遠征）を反映＆謝辞追記
- **更新**: `README.md`, `wiki/people/パペピア.md`, `wiki/people/Rain.md`, `wiki/culture/宅オフの系譜.md`, `wiki/culture/参加費と大会運営費の変遷.md`, `wiki/years/2005.md`, `2006.md`, `2007.md`（※GitHub未プッシュ・待機中）

## 2026-12-31 — パペピア氏証言（2008年2月スプリングバトル32人・年末プレヌマ/ヌマブラ96人1分申請レース・関東3大宅オフ勢力：RAIN宅/さざめ宅/鶯谷勢）を反映
- **更新**: `wiki/years/2008.md`, `wiki/events/ヌマブラ.md`, `wiki/culture/宅オフの系譜.md`, `wiki/people/Rain.md`（※GitHub未プッシュ・待機中）

## 2026-12-31 — 2008年DX残留勢力・公式大会への期待と諦観（ナナキ氏/パペピア氏談）・さざめ氏「外からの関東大会復活」構図を追記
- **更新**: `wiki/years/2008.md`, `wiki/events/ヌマブラ.md`

## 2026-12-31 — 2008.mdのソース別章立て解消・時系列統合＆スマコムによる宅オフ文化興隆（未記録宅オフ多数）を追記
- **更新**: `wiki/years/2008.md`, `wiki/culture/宅オフの系譜.md`, `SCHEMA.md`（ソース別章立て禁止ルール明記）

## 2026-12-31 — 全編年体ページ（1999〜2026年・計24ファイル）のソース別章立てを解消し、時系列・コンテンツ別に統一再構成
- **更新**: `wiki/years/1999.md`〜`2026.md`（`追加記録`・`詳細追記`・`ウェブアーカイブ掘り起こし史料`等のソース別見出しを全廃し、`月次タイムライン`＋テーマ別セクション＋`出典・ソース`へ統合）

## 2026-12-31 — パペピア氏・skpk氏証言（2008年スプリングバトル決勝プロジェクター直視→第1回ヌマブラでのスプリッター分離改善＆ビデオデッキ録画）を追記
- **更新**: `wiki/years/2008.md`, `wiki/culture/大会運営ツールとルール変遷.md`

## 2026-12-31 — SEO対応のため VitePress + GitHub Actions（1ページ1HTML・sitemap.xml・robots.txt・OGP）構成を構築
- **新規作成**: `.vitepress/config.mts`, `.github/workflows/deploy.yml`, `public/robots.txt`, `public/favicon.png`, `package.json`, `package-lock.json`
- **更新**: `.gitignore`, `SCHEMA.md`（ローカルビルド成功・`sitemap.xml` / 全ページHTML生成を確認済み）

## 2026-12-31 — トップページ・編年体索引に「スマ歴史」（けいんさん制作のカレンダー型スマブラ歴史サイト）へのリンクを追加
- **更新**: `README.md`, `wiki/years/index.md`

## 2026-12-31 — EVO 2013 / 2014 の日本DX勢遠征メンバー（Kounotori・シーク・ソバメシ・Flash・Gucci・Kei等）を追記＆パペピア氏・くま氏「Pokedex250」チャット交流へ訂正
- **更新**: `wiki/culture/日本勢の海外遠征史.md`, `wiki/years/2013.md`, `wiki/years/2014.md`, `wiki/events/EVO.md`, `wiki/people/パペピア.md`, `wiki/years/2005.md`

## 2026-12-31 — 単独ページ「任天堂と競技シーンの関わり」を新設
- **新規作成**: `wiki/culture/任天堂と競技シーンの関わり.md`（1999マリオスタジアム〜MLG取り消し〜EVO2013騒動〜EVO2014/E3/2014公式2on2/Apex2015公認〜闘会議GP・実況ガイドライン〜Smashlog/スマつく終了・SWT騒動〜2023大会ガイドライン）
- **索引・サイドバー更新**: `_sidebar.md`, `wiki/index.md`, `wiki/culture/index.md`

## 2026-12-31 — 後光氏証言（愛媛てつや宅オフ・広島30名宅オフ・熊本遠征・DX後期関東「数万円黒字」炎上＆X初期パペピア/エル黒字容認論・2007上京＆下井草勢）・新スマコム登録人数3,800人・RAIN宅2008〜2012を反映・謝辞追記
- **更新**: `README.md`, `wiki/culture/宅オフの系譜.md`, `wiki/culture/参加費と大会運営費の変遷.md`, `wiki/orgs/スマコム.md`, `wiki/years/2004.md`, `wiki/years/2006.md`

## 2026-12-31 — 後光氏追補（ポケモン勢との初期接点：しゃわ・サンダース〔現：コト〕／2002年しゃわ宅宿泊・STG／フォビィ宅64残留／00年代他ゲー移行＆DX前半「待ち・投げ連NG」紳士文化）を反映
- **更新**: `wiki/culture/宅オフの系譜.md`, `wiki/culture/日本の社会情勢とスマブラ史.md`

## 2027-01-01 — 「日本のランキング・シード・キャラランク史」にJPR(haruki)/JJPR(jak)/SPSP(とさかず)、優先枠→ナナキ氏ポイント制→haruki氏厳密化、コロナ以降のjak/P-/DIO/しょーぐん＆YONシードを追記
- **更新**: `wiki/culture/日本のランキングとシード.md`

## 2027-01-01 — 『スマブラ4』期の歴史的位置づけ（2027年以降に繋がる現代インフラ整備期）を編年体・運営史・社会情勢へ追記
- **更新**: `wiki/years/2014.md`, `wiki/years/index.md`, `wiki/culture/大会運営ツールとルール変遷.md`, `wiki/culture/日本の社会情勢とスマブラ史.md`

## 2027-01-01 — SmashWiki 9選手分析（2014〜2019年国内代表大会・平日大会/学祭・2GG/Dubai/Stunfest遠征・闘会議/EVO Japan意義・KVO→KGP継承・JPR URL）を編年体・遠征史・イベントページへ反映
- **更新**: `wiki/years/2014.md`〜`2019.md`, `wiki/culture/日本勢の海外遠征史.md`, `wiki/events/闘会議_EVOJapan.md`, `wiki/culture/日本のランキングとシード.md`

## 2027-01-01 — 「過去の炎上事件と教訓」に米国DXプレイヤー Hax 氏の追放ムーブメントと教訓（DX勢である旨の注意書き付き・エビデンス確認済み）を追記
- **更新**: `wiki/culture/過去の炎上事件と教訓.md`

## 2027-01-01 — 「#BanSteve」騒動（2022 Gimvitational発端→2023 PMLG・米17州BAN・世界ランク集計・日本の「多数決は危険です」・収束）をルール変遷・2022/2023編年体へ追記
- **更新**: `wiki/culture/大会運営ツールとルール変遷.md`, `wiki/years/2022.md`, `wiki/years/2023.md`

## 2027-01-01 — 2006年頃の社会情勢（ニコニコ動画・嫌儲文化2006〜2015・実況削除と違法視・2005年個人情報保護法と「顔出し/本名NG」への転換）を追記
- **更新**: `wiki/culture/日本の社会情勢とスマブラ史.md`, `wiki/orgs/配信クルー.md`

## 2027-01-01 — 2014年ウメブラ9へのDetonatioN梅崎代表来場（にえとの獲得相談）・9月ウメブラへのZhi来場・外部接触開始と当時の低い世間認識を追記
- **更新**: `wiki/years/2014.md`, `wiki/culture/日本の社会情勢とスマブラ史.md`

## 2027-01-01 — 2015年RAINウメブラ4連覇＆平和島勢（RAIN/にえとの/ちょこ）独占時代、2016年7月第24回ウメブラ（ピチ/T/つー上位）＆あばだんご氏のスマメイト呼びかけを追記
- **更新**: `wiki/years/2015.md`, `wiki/years/2016.md`

## 2027-01-01 — 2017年ウメブラJM悲願達成＆GF Mew2King→MkLeoコーチング逆転、Mew2Kingと日本勢の因縁（2012/2017/2023篝火10・Apex2013 LFおおとり戦）を追記
- **更新**: `wiki/years/2017.md`, `wiki/years/2023.md`

## 2027-01-01 — 2019年12月理事会削除＆2020年3月コロナ禍突入/ウメブラSP9中止(100ワニ)・休止宣言、9月EPI(kept主催招待制)と12月第1回篝火(ぬくぬく/てんぷら/わをん・開催批判風潮)を正確に分離追記
- **更新**: `wiki/years/2019.md`, `wiki/years/2020.md`

## 2027-01-01 — 2024〜2026年編年体から個別事務・企画メモ3件（許諾フォーム提出・スプラオフ企画書・法人決算）を削除
- **更新**: `wiki/years/2024.md`, `wiki/years/2025.md`, `wiki/years/2026.md`

## 2027-01-01 — SmashWiki 4選手分析（2020〜2026年国内スーパーメジャー群・海外固定メジャー群・LumiRank/JJPR構造）を編年体・海外遠征史へ反映
- **更新**: `wiki/years/2021.md`〜`2026.md`, `wiki/culture/日本勢の海外遠征史.md`

## 2027-01-01 — 2021〜2026年編年体の整理（個人作業・事務メモ削除、2021年大会展開、2024年ファミ通ウメブラSP10記事URL追加、2026年篝火15幕張メッセ開催＆スマメイト閉幕、総合索引・各年H1見出し刷新＆ニコ生2008年末表記統一）
- **更新**: `wiki/years/2021.md`〜`2026.md`, `wiki/index.md`, `wiki/culture/日本の社会情勢とスマブラ史.md`

## 2027-01-01 — 2020〜2021年スマバトSP13〜22継続開催＆コロナ禍特有の関東→関西遠征への風当たり（個人名非記載）・2020年Frostbite希望/VOYAGE背景追記＆時期不詳メモ削除・2011年/2012年の時期不詳項目を該当月（3月・11月・8月SRT）へ合流
- **更新**: `wiki/years/2011.md`, `wiki/years/2012.md`, `wiki/years/2020.md`, `wiki/years/2021.md`

## 2027-01-01 — SmashWiki 5選手分析（2008〜2012年X期：2010年ケツバト→スマバトX移行、2011年SumabatoX FES、2012年Pioスマ/スマバトX/カリスマX）＆2012年SRT詳述（PiO小展示ホール初開催・AskWolf乱戦優勝・Mew2King無連絡来日と宅オフ行脚）を反映
- **更新**: `wiki/years/2010.md`, `wiki/years/2011.md`, `wiki/years/2012.md`

## 2027-01-01 — 「地方大会の躍進」改題・全国ブロック大会（HST/TSC/ヒロスマ/修羅ブラ/北ブラ/静ブラ/うどんスマ/沖スマ等）拡充＆「賽（SAI）」をEVO Japanページへ移動、2014/2015編年体へ同期
- **更新**: `wiki/events/地方大会_修羅ブラ_ヒロスマ.md`, `wiki/events/闘会議_EVOJapan.md`, `wiki/events/index.md`, `wiki/index.md`, `wiki/years/2014.md`, `wiki/years/2015.md`

## 2027-01-01 — 2019年ウメブラSP4〜SP7詳細（ブルードパックン・SP5伝説GF・SP6クロ優勝＆日清全賞品・SP7ザクレイLosers Run/観戦枠100人完売の衝撃/VGBC会場間違い）を追記
- **更新**: `wiki/years/2019.md`

## 2027-01-01 — 総合索引の紀伝体順序変更（文化・宅オフ・運営史を最上位へ）、orgs/ 3ページ整理（JackGarden→黎明期サイト、PGR→ランキング・シード史、令和トーナメント削除）＆大会運営費用の変遷へケツバト参加費追記
- **更新**: `wiki/index.md`, `_sidebar.md`, `wiki/orgs/index.md`, `wiki/orgs/スマブラーズガーデン.md`, `wiki/culture/日本のランキングとシード.md`, `wiki/culture/参加費と大会運営費の変遷.md`, 全内部リンク張り替え, `wiki/years/2001.md`

## 2027-01-01 — 新スマコムDX勢含む注記・2014年Twitter移行＆Vine流行/衰退・SHIG同時視聴者数推移（X 100弱→ウメブラ8 4,000→SP 2万超＋コロナ前後3〜5倍インフレ注記）を追記
- **更新**: `wiki/orgs/スマコム.md`, `wiki/culture/日本の社会情勢とスマブラ史.md`, `wiki/orgs/配信クルー.md`, `wiki/years/2014.md`

## 2027-01-01 — 2017〜2019年PUBG以降のYouTube Live/Twitch台頭・OPENREC・嫌儲意識低下・Smashlog/サウザー/タミスマ躍進と追い風後の教訓を追記
- **更新**: `wiki/culture/日本の社会情勢とスマブラ史.md`

## 2027-01-01 — 第2回ヌマブラ主催表記を「パップ」→「パペピア」へ修正
- **更新**: `wiki/events/ヌマブラ.md`

## 2027-01-01 — 「大会運営ツールとルール変遷」の序文・ルール史序文を追記し、ルール史を最上位セクションへ再配置
- **更新**: `wiki/culture/大会運営ツールとルール変遷.md`

## 2027-01-01 — サブイベント（乱戦・ダブルス）文化と人数増に伴う省略、およびスマブラ4以前の「競技1on1は任天堂の意に反する」風潮を追記
- **更新**: `wiki/culture/大会運営ツールとルール変遷.md`, `wiki/culture/任天堂と競技シーンの関わり.md`

## 2027-01-01 — 北米におけるスマブラDXの圧倒的勢力（Apex 2015 DX 1,037名/Smash4 837名・10万〜13万視聴、UC Berkeley/2026 GENESIS、NoAのE3/EVO2014 DX起用）＆DX勢vs最新作勢の二分・ライバル関係・サーキット交渉/EVO2種目問題を追記
- **更新**: `wiki/culture/日本勢の海外遠征史.md`, `wiki/culture/任天堂と競技シーンの関わり.md`

## 2027-01-01 — 2014年日本のDX勢い（Battle GateWay登場・ウメブラ月40人頃）＆64/DX/X期ユーザー主導ルール整備（DX複数ステージ・X崖下往復・海外遠征からの反映）を追記
- **更新**: `wiki/years/2014.md`, `wiki/culture/日本勢の海外遠征史.md`, `wiki/culture/大会運営ツールとルール変遷.md`

## 2027-01-01 — ルール変遷の年次マイルストーンを編年体（2005・2008・2014・2017年）へ同期追記＆「戦場・終点」表記順注記を追加
- **更新**: `wiki/years/2005.md`, `wiki/years/2008.md`, `wiki/years/2014.md`, `wiki/years/2017.md`, `wiki/culture/大会運営ツールとルール変遷.md`

## 2027-01-01 — 「文化・宅オフ・運営史」のページ再編・改題・重要順並び替え
- **統合・削除**: `キャラ窓と派閥.md`・スマサー章を `宅オフの系譜.md`（改題：「宅オフ」）へ統合、`シリーズ代表用語.md` を `コミュニティ文化と習慣.md`（改題：「文化・ミーム」）へ統合し旧2ファイル削除。
- **改題・重要順整理**: 「大会運営・ルールの変遷」「大会運営費用の変遷」「任天堂と競技シーンの関わり」「日本勢の海外遠征史」「宅オフ」…の重要順に `_sidebar.md`, `wiki/culture/index.md`, `wiki/index.md`, `README.md` を同期。

## 2027-01-01 — 四街道組（最古のスマブラ勢・関東勢の子孫）・64マリオスタジアム（テレビ東京と関東偏り・9B三兄弟/荒木三兄弟エピソード）・鶯谷勢の苛烈な議論（「雪」氏逸話）を追記
- **更新**: `wiki/culture/宅オフの系譜.md`, `wiki/events/64マリオスタジアム.md`, `wiki/years/1999.md`

## 2027-01-01 — 「宅オフ」ページの重複項目統合＆「日本の社会情勢」JeSU発足による競技プレイ違和感払拭・2014年同時観戦＆一斉ツイート文化・iPhone普及に伴うSNS/YouTube拡大を追記
- **更新**: `wiki/culture/宅オフの系譜.md`, `wiki/culture/日本の社会情勢とスマブラ史.md`

## 2027-01-01 — 「日本のランキング・シード・キャラランク史」にJPR(haruki)/JJPR(jak)/SPSP(とさかず)、優先枠→ナナキ氏ポイント制→haruki氏厳密化、コロナ以降のjak/P-/DIO/しょーぐん＆YONシードを追記
- **更新**: `wiki/culture/日本のランキングとシード.md`

## 2027-01-01 — 『スマブラ4』期の歴史的位置づけ（2027年以降に繋がる現代インフラ整備期）を編年体・運営史・社会情勢へ追記
- **更新**: `wiki/years/2014.md`, `wiki/years/index.md`, `wiki/culture/大会運営ツールとルール変遷.md`, `wiki/culture/日本の社会情勢とスマブラ史.md`

## 2027-01-01 — SmashWiki 9選手分析（2014〜2019年国内代表大会・平日大会/学祭・2GG/Dubai/Stunfest遠征・闘会議/EVO Japan意義・KVO→KGP継承・JPR URL）を編年体・遠征史・イベントページへ反映
- **更新**: `wiki/years/2014.md`〜`2019.md`, `wiki/culture/日本勢の海外遠征史.md`, `wiki/events/闘会議_EVOJapan.md`, `wiki/culture/日本のランキングとシード.md`

## 2027-01-01 — 「過去の炎上事件と教訓」に米国DXプレイヤー Hax 氏の追放ムーブメントと教訓（DX勢である旨の注意書き付き・エビデンス確認済み）を追記
- **更新**: `wiki/culture/過去の炎上事件と教訓.md`

## 2027-01-01 — 「#BanSteve」騒動（2022 Gimvitational発端→2023 PMLG・米17州BAN・世界ランク集計・日本の「多数決は危険です」・収束）をルール変遷・2022/2023編年体へ追記
- **更新**: `wiki/culture/大会運営ツールとルール変遷.md`, `wiki/years/2022.md`, `wiki/years/2023.md`

## 2027-01-01 — 2006年頃の社会情勢（ニコニコ動画・嫌儲文化2006〜2015・実況削除と違法視・2005年個人情報保護法と「顔出し/本名NG」への転換）を追記
- **更新**: `wiki/culture/日本の社会情勢とスマブラ史.md`, `wiki/orgs/配信クルー.md`

## 2027-01-01 — 2014年ウメブラ9へのDetonatioN梅崎代表来場（にえとの獲得相談）・9月ウメブラへのZhi来場・外部接触開始と当時の低い世間認識を追記
- **更新**: `wiki/years/2014.md`, `wiki/culture/日本の社会情勢とスマブラ史.md`

## 2027-01-01 — 2015年RAINウメブラ4連覇＆平和島勢（RAIN/にえとの/ちょこ）独占時代、2016年7月第24回ウメブラ（ピチ/T/つー上位）＆あばだんご氏のスマメイト呼びかけを追記
- **更新**: `wiki/years/2015.md`, `wiki/years/2016.md`

## 2027-01-01 — 2017年ウメブラJM悲願達成＆GF Mew2King→MkLeoコーチング逆転、Mew2Kingと日本勢の因縁（2012/2017/2023篝火10・Apex2013 LFおおとり戦）を追記
- **更新**: `wiki/years/2017.md`, `wiki/years/2023.md`

## 2027-01-01 — 2019年12月理事会削除＆2020年3月コロナ禍突入/ウメブラSP9中止(100ワニ)・休止宣言、9月EPI(kept主催招待制)と12月第1回篝火(ぬくぬく/てんぷら/わをん・開催批判風潮)を正確に分離追記
- **更新**: `wiki/years/2019.md`, `wiki/years/2020.md`

## 2027-01-01 — 2024〜2026年編年体から個別事務・企画メモ3件（許諾フォーム提出・スプラオフ企画書・法人決算）を削除
- **更新**: `wiki/years/2024.md`, `wiki/years/2025.md`, `wiki/years/2026.md`

## 2027-01-01 — SmashWiki 4選手分析（2020〜2026年国内スーパーメジャー群・海外固定メジャー群・LumiRank/JJPR構造）を編年体・海外遠征史へ反映
- **更新**: `wiki/years/2021.md`〜`2026.md`, `wiki/culture/日本勢の海外遠征史.md`

## 2027-01-01 — 2021〜2026年編年体の整理（個人作業・事務メモ削除、2021年大会展開、2024年ファミ通ウメブラSP10記事URL追加、2026年篝火15幕張メッセ開催＆スマメイト閉幕、総合索引・各年H1見出し刷新＆ニコ生2008年末表記統一）
- **更新**: `wiki/years/2021.md`〜`2026.md`, `wiki/index.md`, `wiki/culture/日本の社会情勢とスマブラ史.md`

## 2027-01-01 — 2020〜2021年スマバトSP13〜22継続開催＆コロナ禍特有の関東→関西遠征への風当たり（個人名非記載）・2020年Frostbite希望/VOYAGE背景追記＆時期不詳メモ削除・2011年/2012年の時期不詳項目を該当月（3月・11月・8月SRT）へ合流
- **更新**: `wiki/years/2011.md`, `wiki/years/2012.md`, `wiki/years/2020.md`, `wiki/years/2021.md`

## 2027-01-01 — SmashWiki 5選手分析（2008〜2012年X期：2010年ケツバト→スマバトX移行、2011年SumabatoX FES、2012年Pioスマ/スマバトX/カリスマX）＆2012年SRT詳述（PiO小展示ホール初開催・AskWolf乱戦優勝・Mew2King無連絡来日と宅オフ行脚）を反映
- **更新**: `wiki/years/2010.md`, `wiki/years/2011.md`, `wiki/years/2012.md`

## 2027-01-01 — 「地方大会の躍進」改題・全国ブロック大会（HST/TSC/ヒロスマ/修羅ブラ/北ブラ/静ブラ/うどんスマ/沖スマ等）拡充＆「賽（SAI）」をEVO Japanページへ移動、2014/2015編年体へ同期
- **更新**: `wiki/events/地方大会_修羅ブラ_ヒロスマ.md`, `wiki/events/闘会議_EVOJapan.md`, `wiki/events/index.md`, `wiki/index.md`, `wiki/years/2014.md`, `wiki/years/2015.md`

## 2027-01-01 — 2019年ウメブラSP4〜SP7詳細（ブルードパックン・SP5伝説GF・SP6クロ優勝＆日清全賞品・SP7ザクレイLosers Run/観戦枠100人完売の衝撃/VGBC会場間違い）を追記
- **更新**: `wiki/years/2019.md`

## 2027-01-01 — 総合索引の紀伝体順序変更（文化・宅オフ・運営史を最上位へ）、orgs/ 3ページ整理（JackGarden→黎明期サイト、PGR→ランキング・シード史、令和トーナメント削除）＆大会運営費用の変遷へケツバト参加費追記
- **更新**: `wiki/index.md`, `_sidebar.md`, `wiki/orgs/index.md`, `wiki/orgs/スマブラーズガーデン.md`, `wiki/culture/日本のランキングとシード.md`, `wiki/culture/参加費と大会運営費の変遷.md`, 全内部リンク張り替え
