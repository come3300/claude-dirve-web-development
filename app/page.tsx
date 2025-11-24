import Image from 'next/image';
import Link from 'next/link';

export default async function Page() {
  return (
    <>
      {/* Header Area */}
      <header className="header-area header-sticky">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <nav className="main-nav">
                <a href="/" className="logo">
                  Lava
                </a>
                <ul className="nav">
                  <li className="scroll-to-section"><a href="#welcome" className="menu-item">Home</a></li>
                  <li className="scroll-to-section"><a href="#testimonials" className="menu-item">お客様の声</a></li>
                  <li className="scroll-to-section"><a href="#products" className="menu-item">制作実績</a></li>
                  <li className="scroll-to-section"><a href="#plan" className="menu-item">料金プラン</a></li>
                  <li className="scroll-to-section"><a href="#faq" className="menu-item">Q&A</a></li>
                  <li className="scroll-to-section"><a href="#flow" className="menu-item">制作の流れ</a></li>
                  <li className="scroll-to-section"><a href="#contact-us" className="menu-item">お問い合わせ</a></li>
                </ul>
                <a href="#" className='menu-trigger'>
                  <span>Menu</span>
                </a>
              </nav>
            </div>
          </div>
        </div>
      </header>

      {/* Welcome Area */}
      <div className="welcome-area" id="welcome">
        <div className="header-text">
          <div className="container">
            <div className="row">
              <div className="left-text col-lg-6 col-md-12 col-sm-12 col-xs-12"
                data-scroll-reveal="enter left move 30px over 0.6s after 0.4s">
                <h1>見る人を惹きつける、<br />ワンランク上の<br /><em>WEBサイトを制作</em></h1>
                <p>1000件以上の制作実績を持つクリエイターが、貴社の強みと最新デザインを組み合わせた、競合と差別化できるWEBサイトをご提案します。</p>
                <a href="#contact-us" className="main-button-slider">お問い合わせ</a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* こんなお悩みありませんか？ */}
      <section className="section" id="about">
        <div className="container">
          <div className="row">
            <div className="col-lg-8 offset-lg-2">
              <div className="center-heading">
                <h2>こんなお悩みありませんか？<br /><em>Do you have any of these problems?</em></h2>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-lg-4 col-md-6 col-sm-12 col-xs-12"
              data-scroll-reveal="enter left move 30px over 0.6s after 0.4s">
              <div className="features-item">
                <div className="features-icon">
                  <h2>01</h2>
                  <Image src="/icon1.png" alt="" width={100} height={100} />
                  <h4>デザインが古くて、他社と比べて見劣りしている…</h4>
                  <p>サイト制作からもう15年。自分で見ていてもさすがに古さを実感するようになった。サイトが古い事でかえってマイナスイメージなのでは。</p>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-sm-12 col-xs-12"
              data-scroll-reveal="enter bottom move 30px over 0.6s after 0.4s">
              <div className="features-item">
                <div className="features-icon">
                  <h2>02</h2>
                  <Image src="/icon2.png" alt="" width={100} height={100} />
                  <h4>予算内で、どこまで実現できるのか不安…</h4>
                  <p>予算が限られているのでサイト制作をしてくれる業者が見つかるか不安。最初だけ安く提示されて後で高額請求などもよく聞くし…。</p>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-sm-12 col-xs-12"
              data-scroll-reveal="enter right move 30px over 0.6s after 0.4s">
              <div className="features-item">
                <div className="features-icon">
                  <h2>03</h2>
                  <Image src="/icon3.png" alt="" width={100} height={100} />
                  <h4>売上につながるサイト運営のアドバイスが欲しい…</h4>
                  <p>リニューアルするだけじゃなく、その後のステップアップのサポートもしてくれるような業者を見つけたい。</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="left-image-decor"></div>

      {/* 全てサンプルカンパニーが解決します！ */}
      <section className="section" id="solutions" style={{background: 'linear-gradient(145deg, rgba(244,129,63,1) 0%, rgba(241,85,106,1) 100%)'}}>
        <div className="container">
          <div className="row">
            <div className="col-lg-8 offset-lg-2">
              <div className="center-heading" style={{color: '#fff'}}>
                <h2 style={{color: '#fff'}}>全てサンプルカンパニーが解決します！</h2>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-lg-4 col-md-6 col-sm-12" data-scroll-reveal="enter left move 30px over 0.6s after 0.4s">
              <div className="features-item" style={{background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)'}}>
                <div className="features-icon">
                  <h2 style={{color: 'rgba(255,255,255,0.2)'}}>01</h2>
                  <Image src="/icon1.png" alt="" width={100} height={100} />
                  <h4 style={{color: '#fff'}}>最新トレンドで差をつける</h4>
                  <p style={{color: '#fff'}}>1000件以上の制作実績を持つクリエイターが、貴社の強みと最新デザインを組み合わせた、競合と差別化できるWEBサイトをご提案します。</p>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-sm-12" data-scroll-reveal="enter bottom move 30px over 0.6s after 0.4s">
              <div className="features-item" style={{background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)'}}>
                <div className="features-icon">
                  <h2 style={{color: 'rgba(255,255,255,0.2)'}}>02</h2>
                  <Image src="/icon2.png" alt="" width={100} height={100} />
                  <h4 style={{color: '#fff'}}>安心の定額制プラン</h4>
                  <p style={{color: '#fff'}}>必要な機能と優先順位を明確化し、段階的な開発計画をご提案。見積項目を詳細に明示し、追加費用の心配がない定額制で対応します。</p>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-sm-12" data-scroll-reveal="enter right move 30px over 0.6s after 0.4s">
              <div className="features-item" style={{background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)'}}>
                <div className="features-icon">
                  <h2 style={{color: 'rgba(255,255,255,0.2)'}}>03</h2>
                  <Image src="/icon3.png" alt="" width={100} height={100} />
                  <h4 style={{color: '#fff'}}>成果を生み出す伴走支援</h4>
                  <p style={{color: '#fff'}}>制作後もアクセス解析とユーザー行動の調査結果をもとに、具体的な改善施策をご提案。月次レポートで成長をサポートします。</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="right-image-decor"></div>

      {/* お客様の声 */}
      <section className="section" id="testimonials">
        <div className="container">
          <div className="row">
            <div className="col-lg-8 offset-lg-2">
              <div className="center-heading">
                <h2>お客様の声 <em>Customer Testimonials</em></h2>
                <p>多くのお客様から喜びの声をいただいています。</p>
              </div>
            </div>
            <div className="col-lg-10 col-md-12 col-sm-12 mobile-bottom-fix-big"
              data-scroll-reveal="enter left move 30px over 0.6s after 0.4s">
              <div className="owl-carousel owl-theme">
                <div className="item service-item">
                  <div className="author">
                    <i><Image src="/photo1.jpg" alt="Author One" width={300} height={225} /></i>
                  </div>
                  <div className="testimonial-content">
                    <h4>IT企業の強みが伝わるサイトで採用力アップ</h4>
                    <p>&quot;ベンチャー企業らしい先進的なデザインと、技術力が伝わるコンテンツ作りが秀逸でした。特に開発事例や技術ブログの構成は期待以上。リニューアル後、エンジニアの応募が3倍に増え、採用コストの削減にも繋がっています。&quot;</p>
                    <span>株式会社〇〇 代表取締役 中村様</span>
                  </div>
                </div>
                <div className="item service-item">
                  <div className="author">
                    <i><Image src="/photo2.jpg" alt="Second Author" width={300} height={225} /></i>
                  </div>
                  <div className="testimonial-content">
                    <h4>社員の魅力が伝わるサイトで会社の雰囲気が一新</h4>
                    <p>&quot;女性社員が多い当社の魅力を、スタッフインタビューや福利厚生の紹介で上手く表現していただきました。社員からも『会社の良さが伝わる』と好評です。求人応募も増え、特に女性エンジニアからの問い合わせが着実に増えています。&quot;</p>
                    <span>株式会社〇〇 代表取締役 吉田様</span>
                  </div>
                </div>
                <div className="item service-item">
                  <div className="author">
                    <i><Image src="/photo3.jpg" alt="Author Third" width={300} height={225} /></i>
                  </div>
                  <div className="testimonial-content">
                    <h4>インスタ映えするカフェの世界観をサイトでも表現</h4>
                    <p>&quot;写真の見せ方や色使いなど、カフェの雰囲気を完璧に表現していただき感動しました。予約システムの導入後は電話対応が減り、スタッフの負担も軽減。SNSとの連携で若い層の集客も好調で、休日は予約でほぼ満席になっています。&quot;</p>
                    <span>〇〇 Cafe オーナー 木村様</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 制作実績 */}
      <section className="section" id="products" style={{background: '#f7f7f7'}}>
        <div className="container">
          <div className="row">
            <div className="col-lg-8 offset-lg-2">
              <div className="center-heading">
                <h2>制作実績 <em>Production Achievements</em></h2>
                <p>これまでに手がけた多様なプロジェクトをご紹介します。</p>
              </div>
            </div>
          </div>
          <div className="row" style={{marginTop: '50px'}}>
            {[1, 2, 3, 4, 5, 6].map((num, index) => (
              <div key={index} className="col-lg-4 col-md-6 col-sm-12" style={{marginBottom: '30px'}}>
                <div className="production-item">
                  <Image src={`/thumb${num}.jpg`} alt="" width={400} height={300} />
                  <div className="production-item-content">
                    <h4>株式会社〇〇様</h4>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="row">
            <div className="col-lg-12" style={{textAlign: 'center', marginTop: '30px'}}>
              <a href="#" className="main-button">もっと見る</a>
            </div>
          </div>
        </div>
      </section>

      {/* 料金プラン */}
      <section className="section" id="plan">
        <div className="container">
          <div className="row">
            <div className="col-lg-8 offset-lg-2">
              <div className="center-heading">
                <h2>料金プラン <em>Rate Plans</em></h2>
                <p>お客様のニーズに合わせた3つのプランをご用意しています。</p>
              </div>
            </div>
          </div>
          <div className="row" style={{marginTop: '50px'}}>
            <div className="col-lg-4 col-md-6 col-sm-12" data-scroll-reveal="enter left move 30px over 0.6s after 0.4s">
              <div className="features-item" style={{textAlign: 'center'}}>
                <div className="features-icon">
                  <i className="fa-solid fa-crown" style={{fontSize: '40px', color: '#fba70b', marginBottom: '20px'}}></i>
                  <h4>エコノミープラン</h4>
                  <h2 style={{fontSize: '48px', color: '#f4813f', margin: '20px 0'}}>¥50,000</h2>
                  <div style={{textAlign: 'left', padding: '0 20px'}}>
                    <p>✓ 5ページまで</p>
                    <p>✓ 1案を提案</p>
                    <p>✓ 1ヶ月間サポート</p>
                    <p>✓ レスポンシブ対応</p>
                  </div>
                  <a href="#contact-us" className="main-button" style={{marginTop: '30px'}}>
                    お問い合わせ
                  </a>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-sm-12" data-scroll-reveal="enter bottom move 30px over 0.6s after 0.4s">
              <div className="features-item" style={{textAlign: 'center', border: '3px solid #fba70b'}}>
                <div style={{background: '#fba70b', color: '#fff', padding: '10px', marginTop: '-20px', marginBottom: '20px'}}>
                  <strong>おすすめ</strong>
                </div>
                <div className="features-icon">
                  <i className="fa-solid fa-crown" style={{fontSize: '40px', color: '#fba70b', marginBottom: '20px'}}></i>
                  <h4>スタンダードプラン</h4>
                  <h2 style={{fontSize: '48px', color: '#f4813f', margin: '20px 0'}}>¥100,000</h2>
                  <div style={{textAlign: 'left', padding: '0 20px'}}>
                    <p>✓ 10ページまで</p>
                    <p>✓ 2案を提案</p>
                    <p>✓ 3ヶ月間サポート</p>
                    <p>✓ レスポンシブ対応</p>
                    <p>✓ SEO対策基本</p>
                  </div>
                  <a href="#contact-us" className="main-button" style={{marginTop: '30px'}}>
                    お問い合わせ
                  </a>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-sm-12" data-scroll-reveal="enter right move 30px over 0.6s after 0.4s">
              <div className="features-item" style={{textAlign: 'center'}}>
                <div className="features-icon">
                  <i className="fa-solid fa-crown" style={{fontSize: '40px', color: '#fba70b', marginBottom: '20px'}}></i>
                  <h4>プレミアムプラン</h4>
                  <h2 style={{fontSize: '48px', color: '#f4813f', margin: '20px 0'}}>¥300,000<span style={{fontSize: '20px'}}>〜</span></h2>
                  <div style={{textAlign: 'left', padding: '0 20px'}}>
                    <p>✓ 20ページまで</p>
                    <p>✓ 3案を提案</p>
                    <p>✓ 6ヶ月間サポート</p>
                    <p>✓ レスポンシブ対応</p>
                    <p>✓ SEO対策充実</p>
                    <p>✓ CMS導入</p>
                  </div>
                  <a href="#contact-us" className="main-button" style={{marginTop: '30px'}}>
                    お問い合わせ
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Q&A */}
      <section className="section" id="faq" style={{background: '#f7f7f7'}}>
        <div className="container">
          <div className="row">
            <div className="col-lg-8 offset-lg-2">
              <div className="center-heading">
                <h2>よくいただく質問 <em>FAQ</em></h2>
                <p>お客様からよくいただく質問にお答えします。</p>
              </div>
            </div>
          </div>
          <div className="row" style={{marginTop: '50px'}}>
            <div className="col-lg-10 offset-lg-1">
              <div className="faq-item">
                <h4>Q. 制作期間はどのくらいかかりますか？</h4>
                <p>A. プランや内容によって異なりますが、通常1〜3ヶ月程度となります。エコノミープランで1ヶ月、スタンダードプランで2ヶ月、プレミアムプランで3ヶ月が目安です。</p>
              </div>
              <div className="faq-item">
                <h4>Q. 修正は何回まで対応していただけますか？</h4>
                <p>A. 各プランとも、デザイン確定前であれば回数制限なく修正対応いたします。お客様にご満足いただけるまで調整させていただきます。</p>
              </div>
              <div className="faq-item">
                <h4>Q. 制作後の運用サポートはありますか？</h4>
                <p>A. はい、各プランにサポート期間を設けております。期間中は更新方法のご相談や軽微な修正に対応いたします。期間終了後も有償にて継続サポートが可能です。</p>
              </div>
              <div className="faq-item">
                <h4>Q. スマートフォン対応は含まれていますか？</h4>
                <p>A. はい、全てのプランでレスポンシブデザインを採用しており、PC・タブレット・スマートフォンなど、あらゆるデバイスで最適に表示されます。</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 制作の流れ */}
      <section className="section" id="flow">
        <div className="container">
          <div className="row">
            <div className="col-lg-8 offset-lg-2">
              <div className="center-heading">
                <h2>制作の流れ <em>Production Flow</em></h2>
                <p>お問い合わせから公開まで、4つのステップでサイトを制作します。</p>
              </div>
            </div>
          </div>
          <div className="row" style={{marginTop: '50px'}}>
            <div className="col-lg-10 offset-lg-1">
              <div className="flow-step" data-scroll-reveal="enter left move 30px over 0.6s after 0.4s">
                <div className="flow-number">1</div>
                <div className="flow-content">
                  <h4><i className="fa-solid fa-ear-listen"></i> ヒアリング</h4>
                  <p>お客様のビジネス内容やサイト制作の目的をしっかりとお伺いします。ターゲット層やご希望のデザインイメージ、必要な機能について具体的にヒアリングし、課題解決に向けた方向性を明確化します。</p>
                </div>
              </div>
              <div className="flow-step" data-scroll-reveal="enter left move 30px over 0.6s after 0.5s">
                <div className="flow-number">2</div>
                <div className="flow-content">
                  <h4><i className="fa-solid fa-palette"></i> デザイン制作</h4>
                  <p>ヒアリング内容をもとに、お客様のブランドに最適なデザイン案を作成します。PCやスマホなど、異なるデバイスでの見え方を意識したレスポンシブデザインを採用。カラーパレットやフォントの選定、配置の細部までこだわり、魅力的で使いやすいデザインを形にします。</p>
                </div>
              </div>
              <div className="flow-step" data-scroll-reveal="enter left move 30px over 0.6s after 0.6s">
                <div className="flow-number">3</div>
                <div className="flow-content">
                  <h4><i className="fa-solid fa-code"></i> コーディング</h4>
                  <p>確定したデザインをHTML、CSS、JavaScriptを使用してコーディングします。SEOを考慮した構造や、読み込み速度を意識した軽量なコードで、高品質なサイトを構築します。さらに、スマホやタブレットでも快適に操作できるよう、レスポンシブ対応も徹底します。</p>
                </div>
              </div>
              <div className="flow-step" data-scroll-reveal="enter left move 30px over 0.6s after 0.7s">
                <div className="flow-number">4</div>
                <div className="flow-content">
                  <h4><i className="fa-solid fa-globe"></i> 公開＆サポート</h4>
                  <p>完成したサイトをサーバーにアップロードし、正式に公開します。公開後も安心して運営いただけるよう、更新方法のレクチャーや不具合対応を含む運用サポートをご提供します。必要に応じて定期的な改善提案や分析データの共有も行い、サイトの成長をサポートします。</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 会社概要 */}
      <section className="section" id="company" style={{background: '#f7f7f7'}}>
        <div className="container">
          <div className="row">
            <div className="col-lg-8 offset-lg-2">
              <div className="center-heading">
                <h2>会社概要 <em>Company</em></h2>
              </div>
            </div>
          </div>
          <div className="row" style={{marginTop: '50px'}}>
            <div className="col-lg-10 offset-lg-1">
              <div style={{background: '#fff', borderRadius: '5px', padding: '40px', boxShadow: '0 0 10px rgba(0,0,0,0.1)'}}>
                <table>
                  <tbody>
                    <tr>
                      <th>会社名</th>
                      <td>株式会社サンプルカンパニー</td>
                    </tr>
                    <tr>
                      <th>設立</th>
                      <td>2000年4月1日</td>
                    </tr>
                    <tr>
                      <th>代表者</th>
                      <td>代表取締役 山田太郎</td>
                    </tr>
                    <tr>
                      <th>所在地</th>
                      <td>〒000-0000 東京都XXX区XXXXビル1F</td>
                    </tr>
                    <tr>
                      <th>事業内容</th>
                      <td>Webサイト制作、システム開発、Webマーケティング支援</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer with Contact Form */}
      <footer id="contact-us">
        <div className="container">
          <div className="footer-content">
            <div className="row">
              <div className="col-lg-6 col-md-12 col-sm-12">
                <div className="contact-form">
                  <h3 style={{color: '#fff', marginBottom: '30px'}}>お問い合わせ</h3>
                  <form id="contact" action="" method="post">
                    <div className="row">
                      <div className="col-md-6 col-sm-12">
                        <fieldset>
                          <input name="name" type="text" id="name" placeholder="お名前" required style={{backgroundColor: 'rgba(250,250,250,0.3)'}} />
                        </fieldset>
                      </div>
                      <div className="col-md-6 col-sm-12">
                        <fieldset>
                          <input name="email" type="email" id="email" placeholder="メールアドレス" required style={{backgroundColor: 'rgba(250,250,250,0.3)'}} />
                        </fieldset>
                      </div>
                      <div className="col-lg-12">
                        <fieldset>
                          <textarea name="message" rows={6} id="message" placeholder="お問い合わせ内容" required style={{backgroundColor: 'rgba(250,250,250,0.3)'}}></textarea>
                        </fieldset>
                      </div>
                      <div className="col-lg-12">
                        <fieldset>
                          <button type="submit" id="form-submit" className="main-button">送信する</button>
                        </fieldset>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
              <div className="right-content col-lg-6 col-md-12 col-sm-12">
                <h2>サンプルカンパニー<em>について</em></h2>
                <p>私たちは、お客様のビジネスを成功に導くWebサイト制作とシステム開発を行っています。1000件以上の制作実績と、確かな技術力で、あなたのビジネスをサポートします。
                  <br /><br />お気軽にお問い合わせください。</p>
                <ul className="social">
                  <li><a href="#"><i className="fa fa-facebook"></i></a></li>
                  <li><a href="#"><i className="fa fa-twitter"></i></a></li>
                  <li><a href="#"><i className="fa fa-linkedin"></i></a></li>
                  <li><a href="#"><i className="fa fa-instagram"></i></a></li>
                </ul>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-lg-12">
              <div className="sub-footer">
                <p>Copyright &copy; 2024 Sample Company | All Rights Reserved</p>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
