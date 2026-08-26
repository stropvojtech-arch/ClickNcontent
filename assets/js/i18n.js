/* ============================================================================
   DA / EN language switch
   ----------------------------------------------------------------------------
   Danish stays in the HTML. It is the primary market, it is what the page ships
   as, and it is what a crawler sees without running scripts. English lives here
   as a DA -> EN dictionary keyed on the Danish source string itself, so there
   are no data-i18n attributes to keep in sync — markup can be restructured,
   moved between sections or restyled and the translation still lands.

   Two tiers:
     html  for strings whose translation has to reorder inline markup (<br>,
           <em>, <strong>) — matched and replaced on innerHTML.
     text  for everything else — matched and replaced on individual text nodes,
           so a button's label can be swapped without touching the <svg> next
           to it.
   The html pass runs first; once a heading is English it can no longer match a
   Danish key, so the text pass walks over it harmlessly.

   The Danish original of every node touched is stashed on the way out, so
   switching back is a restore rather than a second translation.

   When this page eventually ships, the same dictionary should be used to render
   a real /en/ document at build time — a client-side swap is right for a
   prototype but not for something that needs to be indexed.
   ========================================================================== */
(function () {
  'use strict';

  var EN = {

    /* Head strings, keyed on the Danish <title> for the same reason the body is
       keyed on its source text: one dictionary serves every page, and a page with
       no entry here simply keeps its Danish head rather than borrowing another
       page's. Titles are rewritten rather than translated — the Danish ones are
       built around Danish search terms, and the English ones should be too. */
    meta: {
      'ClicknContent — Video der skaffer kunder. Ikke bare visninger.': {
        title: 'ClicknContent — Videos that bring in customers. Not just views.',
        description: 'Your external marketing department for video, static ads and ad management on Meta and LinkedIn. See results from 40+ clients.'
      },
      'Sådan arbejder vi: CNC-frameworket og Burst-modellen | ClicknContent': {
        title: 'How we work: the CNC framework and the burst model | ClicknContent',
        description: 'Video for all three stages of your funnel, produced in bursts of 3 to 4 weeks and scaled on data. See how the CNC framework brings in customers on Meta and LinkedIn.'
      },
      'Cases: 82x ROI, 11x leads og 0,90 kr. pr. besøg | ClicknContent': {
        title: 'Cases: 82x ROI, 11x leads and DKK 0.90 per visit | ClicknContent',
        description: 'Documented results with video on Meta: 82x ROI at Ecohus, 11x more leads at Lumant and DKK 0.90 per visit at Hejslet. See the numbers behind every case.'
      },
      'Om os: holdet bag ClicknContent | ClicknContent': {
        title: 'About us: the team behind ClicknContent | ClicknContent',
        description: 'Meet the team behind ClicknContent — a video-led performance agency in Aarhus that builds creatives for paid social and runs the ads itself.'
      },
      'Kontakt: bliv ringet op inden for 2 hverdage | ClicknContent': {
        title: 'Contact: get a call within 2 business days | ClicknContent',
        description: 'Book a meeting or request a call. We answer within 2 business days and get you started with video for paid social on Meta and LinkedIn.'
      },

      /* Case detail pages. The Danish titles lead on the headline number because
         that is what a search result has to carry; the English ones do the same,
         with the amounts restated in the notation an English reader parses
         (DKK before the figure, point as the decimal mark). */
      'Ecohus — 82x ROI på den samlede investering | ClicknContent': {
        title: 'Ecohus — 82x ROI on the total investment | ClicknContent',
        description: '82x ROI on the total investment. Two holiday homes sold for DKK 5.7m in under a year. See the numbers behind the case, measured in the client\u2019s own ad account.'
      },
      'Lumant — 11x flere leads pr. måned | ClicknContent': {
        title: 'Lumant — 11x more leads per month | ClicknContent',
        description: '11x more leads per month. The close rate on sales meetings rose from 25% to 50%. See the numbers behind the case, measured in the client\u2019s own ad account.'
      },
      'Hejslet Begravelsesforretning — 0,90 kr pr. hjemmesidebesøg | ClicknContent': {
        title: 'Hejslet Funeral Directors — DKK 0.90 per website visit | ClicknContent',
        description: 'DKK 0.90 per website visit against DKK 2.79 with the previous agency. Full capacity and 27% above the annual target. See the numbers behind the case.'
      },
      'Boligly — 1.793 sælger-registreringer til 25 kr. stykket | ClicknContent': {
        title: 'Boligly — 1,793 seller registrations at DKK 25 each | ClicknContent',
        description: '1,793 seller registrations at DKK 25 each on the Danish housing market. See the numbers behind the case, measured in the client\u2019s own ad account.'
      },
      'Skønhedsklinik Aarhus — 21 bookinger til 296 kr stykket | ClicknContent': {
        title: 'Skønhedsklinik Aarhus — 21 bookings at DKK 296 each | ClicknContent',
        description: '21 bookings at DKK 296 each in the first two months of video ads. See the numbers behind the case, measured in the client\u2019s own ad account.'
      },
      'Dress for Success — Slog corona-rekorden | ClicknContent': {
        title: 'Dress for Success — Beat the lockdown record | ClicknContent',
        description: 'Beat the lockdown record. \u201CWe have never had anything perform like this.\u201D See the numbers behind the case, measured in the client\u2019s own ad account.'
      },
      'Nadim Aesthetics — 200.000 organiske visninger på 30 dage | ClicknContent': {
        title: 'Nadim Aesthetics — 200,000 organic views in 30 days | ClicknContent',
        description: '200,000 organic views in 30 days. DKK 0 in ad spend. See the numbers behind the case, measured in the client\u2019s own ad account.'
      }
    },

    /* Headings and rich paragraphs. These are written for meaning, not word for
       word — Danish headline rhythm does not survive a literal pass, and the
       line breaks are placed for the English word count. English marketing copy
       also contracts ("it's", "don't"); spelling out every auxiliary is what
       makes a translated page read like a manual. */
    html: {
      'Video der<br>skaffer kunder.<br>Ikke bare<br><em>visninger.</em>':
        'Videos that<br>bring in customers.<br>Not just<br><em>views.</em>',
      'Derfor brænder<br>jeres <em>annoncer ud.</em>':
        'Here is why your<br><em>ads burn out.</em>',
      /* "Video for the whole funnel" is the literal read and says nothing a
         reader can act on. The section's actual claim is that no single format
         can carry the whole journey — each stage needs its own video. */
      'Video til<br>hele funnelen.':
        'Videos for every<br>stage of the funnel.',
      'Creatives der<br>stopper scrollet.':
        'Creatives that<br>stop the scroll.',
      'CNC er bilen.<br>Burst-modellen er <em>motoren.</em>':
        'CNC is the car.<br>The burst model is the <em>engine.</em>',
      'Når data<br>får lov at bestemme.':
        'When data<br>gets to decide.',
      /* the Danish used to be the idiom "lige ud af posen", which had to be
         paraphrased in English; now that it is the plain "lige ud", the direct
         translation both fits the column and keeps the straight-talk promise. */
      'Lad os tale<br>lige ud.':
        'Let\u2019s talk<br>straight.',
      'Klar til annoncer,<br>der <em>ikke brænder ud?</em>':
        'Ready for ads<br>that <em>don\'t burn out?</em>',
      '<strong>CNC er vores framework for performance creative.</strong> Tre faser med hvert sit job, kørende samtidig i jeres annoncekonto.':
        '<strong>CNC is our framework for performance creative.</strong> Three phases, each with its own job, all running at once in your ad account.',
      '<em>END-TO-END</em><strong>Produktion &amp;<br>annoncestyring</strong>':
        '<em>END-TO-END</em><strong>Production &amp;<br>ad management</strong>',
      'Skovvejen 1, 1. sal<br>Aarhus C, 8000':
        'Skovvejen 1, 1st floor<br>Aarhus C, 8000',
      /* The policy itself stays in Danish whichever language is selected — see the
         note on privatlivspolitik.html. Only the link label is translated, so an
         English reader can still find it. */
      '<a href="privatlivspolitik.html">Privatlivspolitik</a> · Aarhus, Danmark':
        '<a href="privatlivspolitik.html">Privacy policy</a> · Aarhus, Denmark',
      '<a href="privatlivspolitik.html" aria-current="page">Privatlivspolitik</a> · Aarhus, Danmark':
        '<a href="privatlivspolitik.html" aria-current="page">Privacy policy</a> · Aarhus, Denmark',
      /* the consent line carries a link now, so it is matched as markup rather
         than as the bare text node it used to be */
      'Jeg accepterer, at ClicknContent må kontakte mig angående min henvendelse. Se <a href="privatlivspolitik.html">privatlivspolitikken</a>.':
        'I agree that ClicknContent may contact me about my enquiry. See the <a href="privatlivspolitik.html">privacy policy</a>.',

      /* --- Sådan arbejder vi --- */
      'Ét system.<br>Ikke tilfældige <em>videoer.</em>':
        'One system.<br>Not scattered <em>videos.</em>',
      /* the front page says "your ads"; this one widens it to the market, so the
         English keeps the generalisation rather than repeating the hero line */
      'Derfor brænder de<br>fleste <em>annoncer ud.</em>':
        'Why most ads<br><em>burn out.</em>',
      'Capture. Nurture.<br><em>Convert.</em>':
        'Capture. Nurture.<br><em>Convert.</em>',
      '<strong>CNC dækker hele kunderejsen på samme tid:</strong> nye mennesker kommer ind, bygger tillid og bliver til kunder. Hver fase har sit eget job og sin egen metric.':
        '<strong>CNC covers the whole customer journey at once:</strong> new people come in, build trust and turn into customers. Each phase has its own job and its own metric.',
      'Alt i ét<br><em>samarbejde.</em>':
        'All of it in one<br><em>partnership.</em>',
      '<strong>I får ikke en menu af enkeltydelser.</strong> I får et system, der producerer, tester, kører og skalerer jeres annoncer, måned efter måned.':
        '<strong>You don\u2019t get a menu of separate services.</strong> You get a system that produces, tests, runs and scales your ads, month after month.',
      'Hvad ville CNC betyde<br>i <em>jeres annoncekonto?</em>':
        'What would CNC do<br>to <em>your ad account?</em>',

      /* --- Cases --- */
      'Når data<br>får lov at <em>bestemme.</em>':
        'When data<br>gets to <em>decide.</em>',
      'Tre tal, der<br>siger det meste.':
        'Three numbers that<br>say most of it.',
      'Hele loggen,<br>tal for tal.':
        'The whole log,<br>number by number.',
      'Hvad kunderne<br>siger bagefter.':
        'What the clients<br>say afterwards.',
      'Klar til at blive vores<br>næste <em>succeshistorie?</em>':
        'Ready to be our<br>next <em>success story?</em>',

      /* --- Om os --- */
      'Tre stiftere.<br>Ét <em>system.</em>':
        'Three founders.<br>One <em>system.</em>',
      'Det I ikke<br>ser på feedet.':
        'What you never<br>see on the feed.',
      'Mød dem, der<br>laver arbejdet.':
        'Meet the people<br>doing the work.',
      'Fire ting, vi<br>står <em>fast</em> på.':
        'Four things<br>we <em>stand</em> by.',
      'Lad os arbejde<br><em>sammen.</em>':
        'Let\u2019s work<br><em>together.</em>',

      /* --- Kontakt --- */
      'Bliv ringet op<br>af <em>os.</em>':
        'Get a call<br>from <em>us.</em>',

      /* --- Case detail pages --- */
      'Tre tal fra<br>samarbejdet.':
        'Three numbers from<br>the partnership.',
      /* "komme i hus" is the idiom for landing something, and it only works in
         Danish because "hus" is also the thing Ecohus sells. English drops the
         pun and keeps the claim: these numbers were earned, not projected. */
      'Sådan kom<br>tallene <em>i hus.</em>':
        'How the numbers<br>were <em>earned.</em>',
      'Hvad der kom<br>ud af det.':
        'What came<br>out of it.',
      'Hvad casen<br>lærte os.':
        'What the case<br>taught us.',
      'Skal jeres tal<br>se <em>sådan ud?</em>':
        'Want your numbers<br>to <em>look like this?</em>',
      'Hvad Lumant<br>siger bagefter.':
        'What Lumant<br>says afterwards.'
    },

    text: {
      /* header + navigation */
      'Sådan arbejder vi': 'How we work',
      'Om os': 'About us',
      'Kontakt': 'Contact',
      'Bliv ringet op': 'Request a call',
      'Se vores cases': 'See our cases',

      /* hero */
      'Performance creative 01 / Meta + LinkedIn': 'Performance creative 01 / Meta + LinkedIn',
      'Vi er jeres eksterne marketingafdeling: video og statiske annoncer, som vi producerer, tester og selv kører på Meta og LinkedIn.':
        'We\u2019re your external marketing department \u2014 video and static ads that we make, test and run for you on Meta and LinkedIn.',
      'STATUS: KØRENDE': 'STATUS: RUNNING',
      'ACCOUNT PERFORMANCE / AKTIVT UDSNIT': 'ACCOUNT PERFORMANCE / ACTIVE SAMPLE',
      /* "takes over" would wrap to three lines inside the gate's width; the
         nominal form keeps the kicker to two like the Danish */
      'CNC OVERTAGER': 'CNC TAKEOVER',
      'FØR CNC': 'BEFORE CNC',
      'EFTER 4 BURSTS': 'AFTER 4 BURSTS',
      'PERFORMANCE VIDEO': 'PERFORMANCE VIDEO',
      'IN-HOUSE PRODUKTION': 'IN-HOUSE PRODUCTION',
      'GENNEMSNITLIG ROI': 'AVERAGE ROI',
      /* decimal comma is Danish notation; the English page has to use a point or
         the figure reads as six thousand two hundred */
      '6,2x': '6.2x',
      'efter CNC overtager': 'after CNC takes over',
      'TESTVOLUMEN': 'TEST VOLUME',
      'creatives leveret': 'creatives delivered',
      'AKTIVE KONTI': 'ACTIVE ACCOUNTS',
      'glade kunder': 'happy clients',

      /* diagnosis */
      'DIAGNOSE / 02': 'DIAGNOSIS / 02',
      'ANNONCER DER BRÆNDER UD': 'ADS THAT BURN OUT',
      'Problemet': 'The problem',
      'Det er ikke budgettet, og det er ikke platformen. Det er jeres creatives.':
        'It\u2019s not the budget. It\u2019s not the platform. It\u2019s your creatives.',
      'Kun salgsindhold': 'Sales content only',
      'De producerer kun salgsindhold og viser det til mennesker, der aldrig har hørt om dem.':
        'They make nothing but sales content, and put it in front of people who have never heard of them.',
      'Priserne stiger': 'Costs climb',
      'Det virker en periode. Så stiger priserne, og resultaterne falder.':
        'It works for a while. Then the costs climb and the results drop off.',
      'Forkert konklusion': 'The wrong conclusion',
      'Konklusionen bliver, at video ikke virker. Men annoncerne var aldrig bygget til hele rejsen.':
        'So the verdict is that video doesn\u2019t work. But those ads were never built to carry the whole journey.',

      /* CNC system */
      'Løsningen 03 / CNC-systemet': 'The solution 03 / The CNC system',
      'CREATIVE ALLOCATION': 'CREATIVE ALLOCATION',
      '100% AF ET BURST': '100% OF ONE BURST',
      'DATA → NÆSTE BURST': 'DATA → NEXT BURST',
      'Stopper scrollet og åbner funnelen. Hook-fokuserede videoer til brede målgrupper, der aldrig har mødt jer før.':
        'Stops the scroll and opens the funnel. Hook-led videos aimed at broad audiences who have never heard of you.',
      'Pattern interrupts, stærke hooks, korte formater der skaber opmærksomhed.':
        'Pattern interrupts, strong hooks and short formats that earn attention.',
      'MÅLES PÅ': 'MEASURED ON',
      'CA. 5-7 VIDEOER PR. BURST': 'APPROX. 5-7 VIDEOS PER BURST',
      'Bygger tillid og genkendelse hos dem, der allerede kender jer. Social proof og menneskene bag brandet.':
        'Builds trust and recognition with people who already know you. Social proof and the people behind the brand.',
      'Testimonials, cases, behind the scenes og faglige svar på reelle spørgsmål.':
        'Testimonials, cases, behind the scenes and expert answers to real questions.',
      'CA. 3-4 VIDEOER PR. BURST': 'APPROX. 3-4 VIDEOS PER BURST',
      'Omsætter opmærksomhed og tillid til leads, salg og bookinger. Konkrete tilbud og tydelig CTA.':
        'Turns attention and trust into leads, sales and bookings. Concrete offers and a clear CTA.',
      'Offer-drevne videoer, urgency-vinkler og direkte svar på de sidste indvendinger.':
        'Offer-led videos, urgency angles and direct answers to the last objections.',
      'CPA og ROAS': 'CPA and ROAS',
      'CA. 4-6 VIDEOER PR. BURST': 'APPROX. 4-6 VIDEOS PER BURST',
      'CNC er ikke lineær. Alle tre faser kører samtidig i jeres annoncekonto.':
        'CNC isn\u2019t a funnel you walk down. All three phases run side by side in your ad account.',

      /* reels */
      'Vores arbejde 04 / Udvalgte creatives': 'Our work 04 / Selected creatives',
      'Udvalgte creatives fra rigtige kampagner. Hold musen over en video for at se den spille.':
        'Creatives pulled straight from live campaigns. Hover any video to play it.',
      'Organisk': 'Organic',
      'Hejslet Begravelsesforretning': 'Hejslet Funeral Directors',

      /* burst model */
      'Burst-modellen 05 / Sådan kører et burst': 'The burst model 05 / How a burst runs',
      'Et burst er en batch på typisk 5 til 16 videoer til alle tre CNC-faser, kørt igennem på 3 til 4 uger.':
        'A burst is a batch of typically 5 to 16 videos across all three CNC phases, run through in 3 to 4 weeks.',
      'UGE 1': 'WEEK 1',
      'UGE 2': 'WEEK 2',
      'UGE 3': 'WEEK 3',
      'UGE 4': 'WEEK 4',
      'Strategi + produktion': 'Strategy + production',
      'Målgruppe, hooks og vinkler lægges fast. Vi scripter, optager og klipper hele batchen.':
        'Audience, hooks and angles are locked. We script, shoot and edit the whole batch.',
      'Alle tre CNC-faser går live på Meta samtidig: Capture, Nurture og Convert.':
        'All three CNC phases go live on Meta at once: Capture, Nurture and Convert.',
      'Data + analyse': 'Data + analysis',
      'Hook rate, hold rate og ROAS afgør, hvad der virker. Vinderne identificeres på tal.':
        'Hook rate, hold rate and ROAS settle the argument. The winners are picked on numbers, not taste.',
      'Vindende elementer skaleres, taberne udskiftes, og næste burst planlægges.':
        'We scale what won, replace what didn\u2019t, and plan the next burst around it.',

      /* cases */
      'Cases 06 / Dokumenteret output': 'Cases 06 / Documented output',
      'Forskellige brancher, samme princip: video til hele funnelen, kørt som ét system i stedet for enkeltstående kampagner.':
        'Different industries, same principle: video for every stage of the funnel, run as one system instead of a string of one-off campaigns.',
      'Bolig & Ejendom': 'Housing & Property',
      'Fra én kampagneidé til et format, der kunne optimeres og skaleres.':
        'One campaign idea turned into a format we could keep optimising and scaling.',
      '5,7 mio. kr. i salg': 'DKK 5.7m in sales',
      'Struktur i budskab og distribution gjorde salgsdialogen væsentligt stærkere.':
        'Putting structure behind the message and the distribution made the sales conversation far stronger.',
      '-70% CPL i måned 1': '-70% CPL in month 1',
      'Begravelse': 'Funeral services',
      'Kontoen blev holdt i markedet længe nok til at skabe stabil, lokal efterspørgsel.':
        'We kept the account in market long enough for steady local demand to build.',
      '27% over mål': '27% above target',
      '0,90 kr. pr. besøg': 'DKK 0.90 per visit',

      /* FAQ */
      'System check 07 / Spørgsmål': 'System check 07 / Questions',
      'Der er ingen sort boks. Kun et system, der skal passe til de tal, I vil flytte.':
        'No black box. Just a system that has to fit the numbers you want to move.',
      'Vi har allerede et bureau. Hvad tilfører I?': 'We already have an agency. What do you add?',
      'Vi kan tage ejerskab for den kreative variabel i jeres performancearbejde. I får et system for test, produktion og læring—ikke bare en ekstra leverandør.':
        'We take ownership of one variable your agency rarely owns: the creative. You get a system for testing, producing and learning—not just another supplier on the invoice.',
      'Vi producerer selv content. Hvorfor skulle vi bruge jer?': 'We already make our own content. Why would we need you?',
      'Godt content er et godt råmateriale. Vi hjælper med at gøre det operationelt: en hypotese, flere brugbare variationer, distribution og et readout, der fortæller, hvad næste runde skal lære.':
        'Good content is good raw material. Our job is to make it operational: a hypothesis, enough variations to test it properly, distribution, and a readout that tells you what the next round should go after.',
      'Video ads virkede ikke for os.': 'Video ads didn\u2019t work for us.',
      'Det er ofte et tegn på, at et enkelt kreativt format har fået ansvar for hele rejsen. Vi opdeler jobbet mellem Capture, Nurture og Convert, så det rigtige signal vurderes på det rigtige tidspunkt.':
        'That usually means one creative format was asked to carry the entire journey. We split the job across Capture, Nurture and Convert, so each signal gets judged at the point where it actually matters.',
      'Hvor hurtigt kan vi få data at arbejde ud fra?': 'How soon do we get data we can act on?',
      'Efter opstart lægger vi en første testplan og et konkret burst. Hvor hurtigt vi kan læse et tydeligt signal afhænger af jeres trafik og budget, men processen er synlig fra første uge.':
        'We start with a test plan and a first burst. How fast a clear signal shows up depends on your traffic and budget — but you can see the process working from week one.',

      /* contact */
      'KONTAKT / 08': 'CONTACT / 08',
      'VI RINGER INDEN FOR 2 HVERDAGE': 'WE CALL WITHIN 2 BUSINESS DAYS',
      'STATUS: ÅBEN': 'STATUS: OPEN',
      'Lad os starte': 'Let\u2019s get started',
      'Udfyld formularen, så ringer vi til dig inden for 2 hverdage og taler om, hvad CNC ville betyde for jeres tal. Selve samtalen forpligter jer ikke til noget.':
        'Fill in the form and we\u2019ll call you within 2 business days to talk through what CNC would mean for your numbers. The call commits you to nothing.',
      'Skovvejen 1, 1. sal · 8000 Aarhus C': 'Skovvejen 1, 1st floor · 8000 Aarhus C',

      /* footer */
      'Jeres eksterne marketingafdeling for video, statiske annoncer og annoncestyring på Meta og LinkedIn.':
        'Your external marketing department for video, static ads and ad management on Meta and LinkedIn.',
      'Sider': 'Pages',
      'Forside': 'Home',
      'CNC-frameworket': 'The CNC framework',
      'Capture: åbn funnelen': 'Capture: open the funnel',
      'Nurture: byg tilliden': 'Nurture: build the trust',
      'Convert: skab salget': 'Convert: make the sale',

      /* ------------------------------------------------------------------ */
      /* Sådan arbejder vi                                                    */
      'SÅDAN ARBEJDER VI / 01': 'HOW WE WORK / 01',
      'CNC-FRAMEWORKET + BURST-MODELLEN': 'THE CNC FRAMEWORK + THE BURST MODEL',
      'Frameworket': 'The framework',
      'Se frameworket': 'See the framework',
      'CNC er vores framework for performance creative: video og statiske annoncer til alle tre faser af jeres funnel, produceret i bursts, testet på data og kørt af os på Meta og LinkedIn.':
        'CNC is our framework for performance creative: video and static ads for all three stages of your funnel, produced in bursts, tested on data and run by us on Meta and LinkedIn.',
      'Det er ikke budgettet, og det er ikke platformen. Det er, at hele funnelen mangler.':
        'It\u2019s not the budget. It\u2019s not the platform. It\u2019s that the whole funnel is missing.',
      'De fleste virksomheder producerer kun salgsindhold og viser det til mennesker, der aldrig har hørt om dem.':
        'Most companies make nothing but sales content, and put it in front of people who have never heard of them.',
      'Løsningen 03 / CNC-frameworket': 'The solution 03 / The CNC framework',
      'Burst-modellen 04 / Motoren bag CNC': 'The burst model 04 / The engine behind CNC',
      'Et burst er en samlet batch af videoer, der dækker alle tre CNC-faser. Produceret, lanceret, målt og itereret i en cyklus på 3 til 4 uger.':
        'A burst is one batch of videos covering all three CNC phases. Produced, launched, measured and iterated on a 3 to 4 week cycle.',
      /* "man" has no clean English equivalent here; "you" would read as an
         instruction to the client, so the sentence goes to the first person */
      'Typisk 5 til 16 videoer pr. burst. Volumen er ikke et mål i sig selv, det er sådan man finder vinderne uden at gætte. Én perfekt video findes ikke på forhånd, den findes i dataen.':
        'Typically 5 to 16 videos per burst. Volume isn\u2019t the point in itself — it\u2019s how we find the winners without guessing. The one perfect video doesn\u2019t exist up front; it shows up in the data.',
      'Alle tre CNC-faser går live på Meta samtidig. Ikke én video ad gangen, hele systemet.':
        'All three CNC phases go live on Meta at the same time. Not one video at a time — the whole system.',
      'Hook rate, hold rate og ROAS afgør, hvad der virker. Vinderne identificeres på tal, ikke mavefornemmelse.':
        'Hook rate, hold rate and ROAS settle what works. The winners are picked on numbers, not on taste.',
      'Vindende elementer skaleres, taberne udskiftes, og næste burst planlægges ud fra dataen.':
        'Winning elements get scaled, losers get replaced, and the next burst is planned around what the data said.',
      'Samarbejdet 05 / Hvad I får': 'The partnership 05 / What you get',
      'Det ligger i partnerskabet': 'What the partnership covers',
      'Video og statiske annoncer til Meta og LinkedIn':
        'Video and static ads for Meta and LinkedIn',
      'Funnel-baseret strategi på tværs af Capture, Nurture og Convert':
        'Funnel-based strategy across Capture, Nurture and Convert',
      'Annoncestyring: vi kører annoncerne, så creative og budget trækker samme vej':
        'Ad management: we run the ads, so creative and budget pull the same way',
      'Burst-produktion og løbende test på data':
        'Burst production and continuous testing on data',
      'Workshops, onboarding og løbende partnerskab':
        'Workshops, onboarding and an ongoing partnership',
      'Hvad systemet har leveret': 'What the system has delivered',
      'ROI, Ecohus': 'ROI, Ecohus',
      'Leads, Lumant': 'Leads, Lumant',
      'Pr. besøg, Hejslet': 'Per visit, Hejslet',
      'Se alle cases': 'See all cases',
      'Vi hjælper også med': 'We also help with',
      'Organisk content, hjemmesider, brandfilm og dronefilm. Altid som supplement til partnerskabet, aldrig som erstatning for det.':
        'Organic content, websites, brand films and drone footage. Always on top of the partnership, never instead of it.',
      'KONTAKT / 06': 'CONTACT / 06',
      'Udfyld formularen, så ringer vi til dig inden for 2 hverdage. Konkret snak, og selve samtalen forpligter jer ikke til noget.':
        'Fill in the form and we\u2019ll call you within 2 business days. A straight conversation, and the call itself commits you to nothing.',

      /* ------------------------------------------------------------------ */
      /* Cases                                                                */
      'DOKUMENTERET OUTPUT': 'DOCUMENTED OUTPUT',
      'Se casene': 'See the cases',
      'Udtalelser': 'Testimonials',
      'Forskellige brancher, samme princip: video til hele funnelen, kørt som ét system i stedet for enkeltstående kampagner. Her er tallene bag.':
        'Different industries, same principle: video for every stage of the funnel, run as one system instead of a string of one-off campaigns. Here are the numbers behind it.',
      'Nøgletal 02 / På tværs af kontiene': 'Key figures 02 / Across the accounts',
      'Tallene nedenfor er målt i kundernes egne annoncekonti, ikke i en rapportskabelon. Hver case har sin egen række længere nede med det fulde regnestykke.':
        'The figures below were measured in the clients\u2019 own ad accounts, not in a reporting template. Every case has its own row further down with the full arithmetic.',
      'ROI på investeringen': 'ROI on the investment',
      'Flere leads pr. måned': 'More leads per month',
      'Kr. pr. besøg': 'DKK per visit',
      '27% over årsmålet': '27% above the annual target',
      'Cases 03 / Syv konti': 'Cases 03 / Seven accounts',
      'Alle tal er målt i kundens egen annoncekonto i den periode, samarbejdet løb. Ingen af dem er annualiserede eller fremskrevne.':
        'Every figure was measured in the client\u2019s own ad account over the period we worked together. None of them are annualised or projected.',
      '82x ROI på den samlede investering med video og Meta-annoncer. Fra én kampagneidé til et format, der kunne optimeres og skaleres.':
        '82x ROI on the total investment in video and Meta ads. One campaign idea turned into a format we could keep optimising and scaling.',
      '11x flere leads pr. måned. Struktur i budskab og distribution løftede lukkeraten på møder fra 25% til 50%.':
        '11x more leads per month. Structure behind the message and the distribution lifted the close rate on meetings from 25% to 50%.',
      '6.469 besøg til 0,90 kr. stykket. Kontoen blev holdt i markedet længe nok til at skabe stabil, lokal efterspørgsel.':
        '6,469 visits at DKK 0.90 each. We kept the account in market long enough for steady local demand to build.',
      '2.214 registreringer på 4 måneder. Sælger-flowet kom ned på 25,47 kr. stykket, under kundens egen KPI.':
        '2,214 registrations in 4 months. The seller flow came down to DKK 25.47 each, under the client\u2019s own KPI.',
      '21 bookinger til 296 kr. stykket via Meta-annoncer. Den bedst kørende annonce ramte 4,88x.':
        '21 bookings at DKK 296 each through Meta ads. The best performing ad hit 4.88x.',
      'Slog corona-rekorden. Kundens egne ord: «Vi har aldrig haft noget, der har performet sådan her.»':
        'Beat the lockdown record. The client\u2019s own words: \u201CWe have never had anything perform like this.\u201D',
      '200.000 organiske visninger på 30 dage. 0 kr. i annoncering.':
        '200,000 organic views in 30 days. DKK 0 in ad spend.',
      /* thousands separators and decimal commas are Danish notation; left as-is
         they read as a factor of a thousand out in the English page */
      '2.214': '2,214',
      '5,7 mio.': 'DKK 5.7m',
      '499 kr': 'DKK 499',
      '0,90 kr': 'DKK 0.90',
      '25,47 kr': 'DKK 25.47',
      '296 kr': 'DKK 296',
      '0 kr.': 'DKK 0',
      '4,88x': '4.88x',
      'Salg': 'Sales',
      'Pr. lead': 'Per lead',
      'Kanal': 'Channel',
      'Lukkerate': 'Close rate',
      'CPL md. 1': 'CPL mo. 1',
      'Besøg': 'Visits',
      'Over årsmål': 'Above annual target',
      'Pr. sælger-reg.': 'Per seller reg.',
      'Videoer': 'Videos',
      'Bookinger': 'Bookings',
      'Bedste ad': 'Best ad',
      'Rekord': 'Record',
      'Salgsperiode': 'Sales period',
      'Dage': 'Days',
      'Annoncering': 'Ad spend',
      'på investeringen': 'on the investment',
      'pr. måned': 'per month',
      'pr. besøg': 'per visit',
      'registreringer på 4 md.': 'registrations in 4 months',
      'pr. booking': 'per booking',
      'bedste periode nogensinde': 'best period ever',
      'organiske visninger': 'organic views',
      'Skønhed': 'Beauty',
      'Mode & Livsstil': 'Fashion & Lifestyle',
      'Skønhed & Æstetik': 'Beauty & Aesthetics',
      'Udtalelser 04 / Kunderne selv': 'Testimonials 04 / The clients themselves',
      'To kunder fortæller, hvad der ændrede sig i deres annoncekonto. Hold musen over en video for at se den spille.':
        'Two clients on what changed in their ad account. Hover any video to play it.',
      'Kunde': 'Client',
      'KONTAKT / 05': 'CONTACT / 05',
      'Udfyld formularen, så ringer vi til dig inden for 2 hverdage og taler om, hvad tallene kunne se ud som hos jer. Selve samtalen forpligter jer ikke til noget.':
        'Fill in the form and we\u2019ll call you within 2 business days to talk about what these numbers could look like for you. The call commits you to nothing.',

      /* ------------------------------------------------------------------ */
      /* Om os                                                                */
      'OM OS / 01': 'ABOUT US / 01',
      'GRUNDLAGT I AARHUS, OKTOBER 2024': 'FOUNDED IN AARHUS, OCTOBER 2024',
      '3 STIFTERE': '3 FOUNDERS',
      'Holdet': 'The team',
      'ClicknContent er et videofokuseret performance-bureau i Aarhus. Vi bygger creatives til paid social og kører annoncerne selv, så det kreative og det kommercielle bliver holdt op mod de samme tal.':
        'ClicknContent is a video-led performance agency in Aarhus. We build creatives for paid social and run the ads ourselves, so the creative work and the commercial result are held to the same numbers.',
      'Bag kameraet 02 / Fra optagelserne': 'Behind the camera 02 / From the shoots',
      'Et burst er lige så meget logistik som idé: lokationer, lys, medvirkende og en optagedag, der skal give råmateriale nok til hele funnelen.':
        'A burst is as much logistics as it is an idea: locations, lighting, people on camera, and a shoot day that has to yield enough raw material for the whole funnel.',
      'Teamet 03 / Stifterne': 'The team 03 / The founders',
      'Salg, drift og creatives sidder samme sted. Det er derfor en annoncevinkel kan gå fra samtale til optagelse uden at blive sendt videre til et andet led.':
        'Sales, operations and creative all sit in the same room. That is why an ad angle can go from conversation to camera without being handed off to somebody else.',
      'Værdier 04 / Sådan arbejder vi sammen': 'Values 04 / How we work together',
      'De står her, fordi de afgør noget i praksis: hvad vi måler på, hvor lang tid et creative må tage, og hvem der tager beslutningen.':
        'They are here because they decide something in practice: what we measure, how long a creative is allowed to take, and who makes the call.',
      'Resultatdrevet': 'Results-driven',
      'Alt vi laver måles på performance. Vi optimerer for kunder og salg, ikke likes.':
        'Everything we make is measured on performance. We optimise for customers and sales, not likes.',
      'Kreativt håndværk': 'Creative craft',
      'Forskellen på en video, folk scroller forbi, og en der stopper dem, ligger i håndværket. Det nørder vi.':
        'The difference between a video people scroll past and one that stops them is craft. That is the part we obsess over.',
      'Hurtig eksekvering': 'Fast execution',
      'Fra idé til færdigt creative på dage, ikke uger. Tempo er en del af vores DNA.':
        'From idea to finished creative in days, not weeks. Pace is part of how we work.',
      'Ægte partnerskab': 'A real partnership',
      'Vi ser os selv som en forlængelse af jeres team, ikke som en leverandør.':
        'We see ourselves as an extension of your team, not as a supplier.',
      'Udfyld formularen, så ringer vi til dig inden for 2 hverdage. Vi er altid klar til en snak om, hvordan vi kan hjælpe, og selve samtalen forpligter jer ikke til noget.':
        'Fill in the form and we\u2019ll call you within 2 business days. We\u2019re always up for a conversation about how we could help, and the call commits you to nothing.',
      'Bartosz står for salg, pitch og kunderelationer hos ClicknContent. Han rådgiver danske virksomheder om, hvordan video kan bruges kommercielt i stedet for som pynt.':
        'Bartosz runs sales, pitching and client relationships at ClicknContent. He advises Danish companies on using video commercially rather than as decoration.',
      'Kasper står for drift, annoncestyring og måling hos ClicknContent. Han bygger de systemer, der gør, at creatives bliver testet på data i stedet for på mavefornemmelse.':
        'Kasper runs operations, ad management and measurement at ClicknContent. He builds the systems that get creatives tested on data instead of on gut feel.',
      'Stig står for produktion, optagelse og klipning hos ClicknContent. Han oversætter en annoncevinkel til et creative, der stopper scrollet i de første tre sekunder.':
        'Stig runs production, shooting and editing at ClicknContent. He turns an ad angle into a creative that stops the scroll in the first three seconds.',

      /* ------------------------------------------------------------------ */
      /* Kontakt                                                              */
      'KONTAKT / 01': 'CONTACT / 01',
      'Udfyld formularen, så ringer vi til dig inden for 2 hverdage. Konkret snak uden salgsmanuskript, og selve samtalen forpligter jer ikke til noget.':
        'Fill in the form and we\u2019ll call you within 2 business days. A straight conversation with no sales script, and the call commits you to nothing.',
      'Udfyld, så ringer vi': 'Fill this in and we\u2019ll call',
      'Navn': 'Name',
      'Navn er påkrævet': 'Name is required',
      'Telefon': 'Phone',
      'Telefonnummer er påkrævet': 'Phone number is required',
      'Ugyldig email-adresse': 'Invalid email address',
      'Virksomhed': 'Company',
      '(valgfri)': '(optional)',
      'Besked': 'Message',
      'Du skal acceptere, at vi må kontakte dig.': 'You have to agree that we may contact you.',
      'Sender...': 'Sending...',
      /* the two replies the form gives after a submit */
      'Tak — vi har modtaget din henvendelse og ringer inden for 2 hverdage.':
        'Thank you — we have your enquiry and will call within 2 business days.',
      'Beskeden kunne ikke sendes. Prøv igen, eller skriv til kontakt@clickncontent.dk.':
        'The message could not be sent. Please try again, or email kontakt@clickncontent.dk.',
      'Noget gik galt. Prøv igen eller ring til os.': 'Something went wrong. Try again or give us a call.',
      'Vi ringer inden for 2 hverdage. Selve samtalen forpligter dig ikke til noget.':
        'We call within 2 business days. The call itself commits you to nothing.',
      'Kontaktoplysninger': 'Contact details',
      'Adresse': 'Address',
      /* the footer address is one <p> and is handled in the html tier; this is the
         same street on its own line inside the contact card's <dd> */
      'Skovvejen 1, 1. sal': 'Skovvejen 1, 1st floor',
      'Vil du hellere vælge tidspunktet selv?': 'Would you rather pick the time yourself?',
      'Book direkte i kalenderen, så ringer vi op på det tidspunkt, du vælger.':
        'Book straight into the calendar and we\u2019ll call at the time you pick.',
      'Book et tidspunkt': 'Book a time',
      'Har du bare et spørgsmål?': 'Just have a question?',
      'Skriv til os, så svarer vi inden for 2 hverdage.': 'Write to us and we\u2019ll answer within 2 business days.',
      'Send besked': 'Send a message',
      'Kalender': 'Calendar',
      'Kan du ikke se kalenderen?': 'Can\u2019t see the calendar?',
      'Åbn den i et nyt vindue': 'Open it in a new window',

      /* ------------------------------------------------------------------ */
      /* Case detail pages — the chrome every one of the seven shares          */
      'Alle cases': 'All cases',
      'Se resultaterne': 'See the results',
      'Fakta': 'Facts',
      'Branche': 'Industry',
      'Ydelse': 'Service',
      'CASES / 1 AF 7': 'CASES / 1 OF 7',
      'CASES / 2 AF 7': 'CASES / 2 OF 7',
      'CASES / 3 AF 7': 'CASES / 3 OF 7',
      'CASES / 4 AF 7': 'CASES / 4 OF 7',
      'CASES / 5 AF 7': 'CASES / 5 OF 7',
      'CASES / 6 AF 7': 'CASES / 6 OF 7',
      'CASES / 7 AF 7': 'CASES / 7 OF 7',
      'Nøgletal 02 / Målt i kontoen': 'Key figures 02 / Measured in the account',
      /* the label counts the three stat cards, so it is one figure per card */
      'NØGLETAL 01': 'FIGURE 01',
      'NØGLETAL 02': 'FIGURE 02',
      'NØGLETAL 03': 'FIGURE 03',
      'Baggrund 03 / Fra opgave til løsning': 'Background 03 / From brief to solution',
      'OPGAVEN': 'THE BRIEF',
      'UDFORDRING': 'CHALLENGE',
      'Udfordringen': 'The challenge',
      'LØSNING': 'SOLUTION',
      'Løsningen': 'The solution',
      'Hvert punkt er en aflæsning fra kontoen, ikke et estimat. Vil I se, hvordan det samme regnestykke ser ud hos jer, så tager vi det på en opringning.':
        'Every line here is a reading taken from the account, not an estimate. If you want to see what the same arithmetic looks like in yours, we\u2019ll take it on a call.',
      'Læring 05 / Det vi tager med': 'Lessons 05 / What we take with us',
      'Udtalelse 06 / Kunden selv': 'Testimonial 06 / The client\u2019s own words',
      'KONTAKT / 07': 'CONTACT / 07',
      'Udfyld formularen, så ringer vi til dig inden for 2 hverdage og taler om, hvad der skal til. Selve samtalen forpligter jer ikke til noget.':
        'Fill in the form and we\u2019ll call you within 2 business days to talk about what it would take. The call itself commits you to nothing.',
      'Se alle syv cases': 'See all seven cases',

      /* --- 001 Ecohus --- */
      'CNC FRAMEWORK: VIDEO, ANNONCERING OG ITERATION': 'CNC FRAMEWORK: VIDEO, ADS AND ITERATION',
      'CNC framework: video, annoncering og iteration': 'CNC framework: video, ads and iteration',
      'Case 001 / Bolig & Ejendom': 'Case 001 / Housing & Property',
      'BOLIG & EJENDOM': 'HOUSING & PROPERTY',
      /* "sommerhus" is a holiday cottage, not a house you live in — "summer
         house" would read as a garden building */
      '82x ROI på den samlede investering. To sommerhuse solgt for 5,7 mio. kr på under et år.':
        '82x ROI on the total investment. Two holiday homes sold for DKK 5.7m in under a year.',
      'Tallene er trukket i Ecohus\u2019 egen annoncekonto i den periode, samarbejdet løb. Ingen af dem er annualiserede eller fremskrevne.':
        'The figures are pulled from Ecohus\u2019 own ad account over the period we worked together. None of them are annualised or projected.',
      'ROI på samlet investering': 'ROI on total investment',
      '5,7 mio. kr': 'DKK 5.7m',
      'Salg via Meta-leads': 'Sales from Meta leads',
      'Pris pr. lead': 'Cost per lead',
      'Om Ecohus': 'About Ecohus',
      'Ecohus bygger færdige kvalitetssommerhuse. Da samarbejdet startede i oktober 2025, var virksomheden helt ny: solid håndværksmæssig erfaring, men ingen tilstedeværelse på sociale medier og ingen erfaring med marketing.':
        'Ecohus builds turnkey quality holiday homes. When the partnership started in October 2025 the company was brand new: real craftsmanship behind it, but no presence on social media and no experience with marketing.',
      'Opgaven var at bygge en komplet annonceringsmotor fra bunden og skaffe de første betalende kunder. Et sommerhus er en beslutning i millionklassen, så annoncerne skulle både skabe opmærksomhed hos en bred målgruppe og være konkrete nok til at generere seriøse leads.':
        'The job was to build a complete advertising engine from scratch and bring in the first paying customers. A holiday home is a million-krone decision, so the ads had to reach a broad audience and still be concrete enough to produce serious leads.',
      'Vi producerede 4 videoer og 2 billeder til Meta og satte én bred kampagne op med leadgenerering som mål. Vinklerne blev testet mod hinanden: hook-videoer der svarede direkte på købernes største spørgsmål om pris, tempo og kvalitet, en testimonial med en rigtig kunde og en video om den enkle byggeproces. Vinderne fik budgettet, resten blev skiftet ud.':
        'We produced 4 videos and 2 images for Meta and set up one broad campaign optimised for lead generation. The angles were tested against each other: hook videos answering the buyers\u2019 biggest questions about price, speed and quality, a testimonial with a real customer, and a video about how simple the build process is. The winners got the budget, the rest were replaced.',
      'Resultater 04 / Resultater (oktober 2025 til januar 2026)': 'Results 04 / Results (October 2025 to January 2026)',
      '34 leads til 499 kr pr. lead.': '34 leads at DKK 499 per lead.',
      'To sommerhuse solgt for samlet 5,7 mio. kr på under et år.': 'Two holiday homes sold for a combined DKK 5.7m in under a year.',
      '82x ROI målt på den samlede investering, inklusive vores honorar.': '82x ROI measured on the total investment, our fee included.',
      'Unik CTR på 4,03% og CPM på 81,38 kr med bred målretning.': 'A unique CTR of 4.03% and a CPM of DKK 81.38 on broad targeting.',
      'Hook-videoer slog testimonials': 'Hook videos beat testimonials',
      'Videoen der svarede direkte på købernes primære indvending, billigere, hurtigere og i høj kvalitet, genererede flest leads til lavest pris.':
        'The video that answered the buyers\u2019 main objection head on — cheaper, faster and still high quality — produced the most leads at the lowest cost.',
      'Meta virker også i millionklassen': 'Meta works at million-krone price points too',
      '499 kr pr. lead for et produkt til i gennemsnit 2,85 mio. kr viser, at paid social ikke kun er for lavprisprodukter.':
        'DKK 499 per lead on a product averaging DKK 2.85m shows that paid social is not just for low-ticket products.',
      'Bred målretning fra start': 'Broad targeting from day one',
      'Ét annoncesæt og en bred målgruppe gav lav CPM. Meta fandt selv de rigtige mennesker, når videoerne talte tydeligt til dem.':
        'One ad set and a broad audience kept the CPM low. Meta found the right people on its own, as long as the videos spoke to them clearly.',

      /* --- 002 Lumant --- */
      'VIDEO CREATIVES & CREATIVE STRATEGI': 'VIDEO CREATIVES & CREATIVE STRATEGY',
      'Video creatives & creative strategi': 'Video creatives & creative strategy',
      '11x flere leads pr. måned. Lukkeraten på salgsmøder steg fra 25% til 50%.':
        '11x more leads per month. The close rate on sales meetings rose from 25% to 50%.',
      'Tallene er trukket i Lumants egen annoncekonto i den periode, samarbejdet løb. Ingen af dem er annualiserede eller fremskrevne.':
        'The figures are pulled from Lumant\u2019s own ad account over the period we worked together. None of them are annualised or projected.',
      'Leads pr. måned': 'Leads per month',
      'CPL første måned': 'CPL in month 1',
      '25% til 50%': '25% to 50%',
      'Om Lumant': 'About Lumant',
      'Lumant er en dansk SaaS-platform, hvor selvstændige coaches, terapeuter, undervisere og eksperter bygger og sælger onlinekurser. Da samarbejdet startede i august 2025, kørte Lumant selv Meta-annoncer, men uden kreativt volumen og uden en struktureret måde at teste video på.':
        'Lumant is a Danish SaaS platform where independent coaches, therapists, teachers and experts build and sell online courses. When the partnership started in August 2025, Lumant was already running its own Meta ads, but without creative volume and without a structured way to test video.',
      'Leadprisen lå i gennemsnit på 731 kr, og lukkeraten på salgsmøder var 25%. B2B-annoncering på Meta kræver både volumen og præcision: uden et konstant flow af nye creatives brænder selv gode kampagner ud, og budskabet skal ramme en smal målgruppe præcist.':
        'The cost per lead averaged DKK 731, and the close rate on sales meetings was 25%. B2B advertising on Meta takes both volume and precision: without a constant flow of new creatives even good campaigns burn out, and the message has to land squarely with a narrow audience.',
      'Vi har produceret 35 talking-head videoer med direktør Rasmus som ansigt udadtil, alle bygget til Meta-annoncering. Vinklerne testes løbende mod hinanden: sammenligning, pris og værdi, urgency og testimonials. Vinderne skaleres, taberne skiftes ud, og næste runde bygger videre på dataen.':
        'We have produced 35 talking-head videos with CEO Rasmus as the face of the company, all built for Meta advertising. The angles are tested against each other continuously: comparison, price and value, urgency and testimonials. Winners get scaled, losers get replaced, and the next round builds on the data.',
      'Resultater 04 / Lead-generering': 'Results 04 / Lead generation',
      '11x flere månedlige leads: fra 7,7 til 84,6 i gennemsnit.': '11x more monthly leads: from 7.7 to 84.6 on average.',
      '70% lavere pris pr. lead allerede i den første måned.': '70% lower cost per lead in the very first month.',
      'Lukkeraten på salgsmøder steg fra 25% til 50%.': 'The close rate on sales meetings rose from 25% to 50%.',
      'Stabil leadpris gennem en 25x skalering af annoncebudgettet.': 'A stable cost per lead through a 25x scale-up of the ad budget.',
      'Direktøren foran kameraet virker i B2B': 'The CEO on camera works in B2B',
      'Talking-head videoer med direktøren som ansigt skabte genkendelse og tillid hos en smal B2B-målgruppe. Person slår brand.':
        'Talking-head videos with the CEO as the face built recognition and trust with a narrow B2B audience. Person beats brand.',
      'Annoncer slog organisk for denne type virksomhed': 'Paid beat organic for this kind of business',
      'De første videoer blev også postet organisk, men betalt distribution leverede markant bedre. Budgettet skal derhen, hvor dataen peger.':
        'The first videos were posted organically as well, but paid distribution delivered markedly better. The budget belongs wherever the data points.',
      'Stabil leadpris kræver løbende creative-testning': 'A stable cost per lead takes continuous creative testing',
      'Leadprisen holdt sig stabil gennem en 25x budgetskalering, fordi der konstant blev testet nye vinkler i stedet for at slide de samme annoncer op.':
        'The cost per lead held steady through a 25x budget scale-up, because new angles were tested constantly instead of wearing the same ads out.',
      'Se Lumants egen udtalelse om samarbejdet. Hold musen over videoen for at se den spille.':
        'Hear Lumant\u2019s own take on the partnership. Hover over the video to play it.',

      /* --- 003 Hejslet Begravelsesforretning --- */
      'VIDEO PRODUKTION & META ADS': 'VIDEO PRODUCTION & META ADS',
      'Video produktion & Meta ads': 'Video production & Meta ads',
      'Case 003 / Lokale services': 'Case 003 / Local services',
      'LOKALE SERVICES': 'LOCAL SERVICES',
      'Lokale services': 'Local services',
      '0,90 kr pr. hjemmesidebesøg mod 2,79 kr hos det tidligere bureau. Fuld kapacitet og 27% over årsmålet.':
        'DKK 0.90 per website visit against DKK 2.79 with the previous agency. Full capacity and 27% above the annual target.',
      'Tallene er trukket i Hejslet Begravelsesforretnings egen annoncekonto i den periode, samarbejdet løb. Ingen af dem er annualiserede eller fremskrevne.':
        'The figures are pulled from Hejslet Funeral Directors\u2019 own ad account over the period we worked together. None of them are annualised or projected.',
      'Pris pr. besøg': 'Cost per visit',
      'Over årsmålet': 'Above the annual target',
      'Hjemmesidebesøg': 'Website visits',
      'Om Hejslet Begravelsesforretning': 'About Hejslet Funeral Directors',
      'Hejslet Begravelsesforretning er en lokal aktør, som primært fik kunder gennem mund-til-mund og eksisterende netværk. Det gav en ustabil tilgang af henvendelser og begrænsede muligheder for at skalere forretningen.':
        'Hejslet Funeral Directors is a local business that got most of its clients through word of mouth and an existing network. Enquiries arrived unevenly, and there was little room to grow.',
      'De ønskede en mere stabil og forudsigelig tilgang af nye henvendelser. Samtidig opererer branchen i et følsomt og tillidsbaseret marked, hvor klassisk reklame har begrænset effekt. Tillid og personlighed vejer tungere end produktionsværdi, og det krævede en anden kreativ tilgang.':
        'They wanted a steadier, more predictable flow of new enquiries. At the same time the trade sits in a sensitive, trust-based market where conventional advertising has limited effect. Trust and personality weigh heavier than production value, and that called for a different creative approach.',
      'Vi producerede 15 videoer over 3 måneder, hvoraf 10 blev annonceret, med ejeren Frank selv som frontfigur i alle videoer. I stedet for kun at producere klassisk content arbejdede vi bevidst med to typer kreative vinkler, der tilsammen skabte både tillid og opmærksomhed.':
        'We produced 15 videos over 3 months, 10 of which ran as ads, with owner Frank fronting every one of them. Rather than only making conventional content, we deliberately worked with two kinds of creative angle that together built both trust and attention.',
      'Resultater 04 / Resultater (3 måneder)': 'Results 04 / Results (3 months)',
      '6.469 hjemmesidebesøg til 0,90 kr pr. besøg, mod 2,79 kr hos det tidligere bureau.':
        '6,469 website visits at DKK 0.90 each, against DKK 2.79 with the previous agency.',
      '27% over omsætningsmålet for hele året, målt efter 3 måneder mod samme periode året før.':
        '27% above the revenue target for the full year, measured after 3 months against the same period a year earlier.',
      'Fuld kapacitet nået. 54.004 personer nået i lokalområdet.': 'Full capacity reached. 54,004 people reached in the local area.',
      'Pattern interrupts virker også i begravelse': 'Pattern interrupts work in funeral services too',
      'Videoer der brød forventningen, fx en trompet på stranden eller en Tesla-rustvogn, fik folk til at standse op, netop fordi det var anderledes end forventet.':
        'Videos that broke the expectation — a trumpet on the beach, a Tesla hearse — made people stop precisely because they were not what you expect.',
      'Tillid og genkendelse slår poleret produktion': 'Trust and recognition beat polished production',
      'I følsomme brancher var Frank som ansigt den afgørende variabel. De bedste videoer kombinerede et stærkt visuelt hook med troværdig kommunikation fra ejeren.':
        'In a sensitive trade, Frank as the face was the deciding variable. The best videos paired a strong visual hook with credible words from the owner.',
      'Lavt budget kan levere fuld kapacitet': 'A small budget can still fill the calendar',
      'Et beskedent annoncebudget var nok til at fylde kalenderen, fordi den kreative vinkel og målretningen sad rigtigt.':
        'A modest ad budget was enough to fill the calendar, because the creative angle and the targeting were both right.',

      /* --- 004 Boligly --- */
      'VIDEOPRODUKTION OG ANALYSE AF ANNONCEDATA': 'VIDEO PRODUCTION AND AD DATA ANALYSIS',
      'Videoproduktion og analyse af annoncedata': 'Video production and ad data analysis',
      '1.793 sælger-registreringer til 25 kr. stykket på det danske boligmarked.':
        '1,793 seller registrations at DKK 25 each on the Danish housing market.',
      'Tallene er trukket i Boliglys egen annoncekonto i den periode, samarbejdet løb. Ingen af dem er annualiserede eller fremskrevne.':
        'The figures are pulled from Boligly\u2019s own ad account over the period we worked together. None of them are annualised or projected.',
      'Videoer produceret': 'Videos produced',
      'Registreringer': 'Registrations',
      'Om Boligly': 'About Boligly',
      'Boligly er en dansk proptech-platform, der matcher boligejere og boligkøbere, før boligen rammer markedet. Boligejere opretter en salgsprofil, købere opretter et boligønske, og ejendomsmæglere er den betalende part. En platform af den type lever af volumen på begge sider.':
        'Boligly is a Danish proptech platform that matches homeowners with homebuyers before a property reaches the market. Owners create a sale profile, buyers register what they are looking for, and estate agents are the paying party. A platform like that lives on volume on both sides.',
      'En to-sidet platform har et dobbelt vækstproblem: uden sælgere er der intet at vise køberne, og uden købere er der ingen grund til at registrere sin bolig. Boligly skulle skaffe registreringer i begge flows via Meta-annoncering, og prisen per registrering skulle holdes under 30 kr. i sælgerflowet og under 35 kr. i køberflowet for at forretningsmodellen hang sammen.':
        'A two-sided platform has a double growth problem: without sellers there is nothing to show buyers, and without buyers there is no reason to list your home. Boligly needed registrations on both flows through Meta advertising, and the cost per registration had to stay under DKK 30 on the seller flow and under DKK 35 on the buyer flow for the business model to add up.',
      'Vi producerede 6 videoer bygget til Meta-annoncering, med hver sin kreative vinkel fordelt på de to flows. Til sælgerflowet: en demo-video der viser præcis hvordan platformen virker, en scenarie-video der rammer en konkret sælgersituation, og en indvendingshåndtering der besvarer spørgsmålet \'hvorfor er det gratis?\'. Til køberflowet: en founder-video der bygger troværdighed, en indvendingshåndtering og en USP-video om at se boliger før de rammer markedet. Boligly kører selv annonceringen. Vi leverer videoerne og analyserer deres Meta-data løbende, så hver ny produktionscyklus bygger videre på det, tallene viser virker. Pointen var ikke at lave én perfekt video, men at teste forskellige hooks og vinkler mod hinanden og lade dataene udpege vinderne.':
        'We produced 6 videos built for Meta advertising, each with its own creative angle, split across the two flows. For the seller flow: a demo video showing exactly how the platform works, a scenario video aimed at one concrete seller situation, and an objection handler answering the question \u201Cwhy is it free?\u201D. For the buyer flow: a founder video that builds credibility, an objection handler, and a USP video about seeing homes before they reach the market. Boligly runs the advertising itself. We deliver the videos and keep analysing their Meta data, so every new production cycle builds on what the numbers say is working. The point was never to make one perfect video, but to test different hooks and angles against each other and let the data pick the winners.',
      'Resultater 04 / Resultater (12. marts til 7. juli 2026)': 'Results 04 / Results (12 March to 7 July 2026)',
      '2.214 registreringer på 4 måneder.': '2,214 registrations in 4 months.',
      'Sælger-flowet til 25,47 kr. pr. registrering, klart under kundens KPI på 30 kr.':
        'The seller flow at DKK 25.47 per registration, comfortably under the client\u2019s KPI of DKK 30.',
      'Bedste video, \'Sådan virker Boligly\', leverede alene 1.322 registreringer til 24,00 kr. stykket.':
        'The best video, \u201CHow Boligly works\u201D, delivered 1,322 registrations on its own at DKK 24.00 each.',
      'Køber-flowet til 53,25 kr. pr. registrering, næste fokusområde (KPI: 35 kr.).':
        'The buyer flow at DKK 53.25 per registration — the next area of focus (KPI: DKK 35).',
      'Demo slår alt i sælgerflowet': 'The demo beats everything in the seller flow',
      'Videoen der bare viser hvordan platformen virker, leverede den laveste pris, den højeste CTR og den bedste retention. Når produktet er nyt for markedet, er forklaring det stærkeste salgsargument.':
        'The video that simply shows how the platform works delivered the lowest cost, the highest CTR and the best retention. When the product is new to the market, explaining it is the strongest sales argument there is.',
      'Hook og retention sad i hver sin video': 'Hook and retention sat in two different videos',
      'Scenarie-videoen var bedst til at stoppe scroll (32,2% hook rate), demo-videoen bedst til at holde folk til enden. Den kombination tester vi som hybrid i næste produktionscyklus.':
        'The scenario video was best at stopping the scroll (32.2% hook rate), the demo video best at holding people to the end. We are testing that combination as a hybrid in the next production cycle.',
      'Ens videoer bliver behandlet som én video': 'Similar videos get treated as one video',
      'De tre køber-videoer endte med næsten identisk pris per registrering, fordi Metas algoritme grupperer kreativer der ligner hinanden for meget. Diversitet i ansigter og settings er lige så vigtigt som diversitet i budskaber.':
        'The three buyer videos ended up at almost identical cost per registration, because Meta\u2019s algorithm groups creatives that look too much alike. Diversity in faces and settings matters as much as diversity in messages.',

      /* --- 005 Skønhedsklinik Aarhus --- */
      'Case 005 / Skønhed': 'Case 005 / Beauty',
      'SKØNHED': 'BEAUTY',
      '21 bookinger til 296 kr stykket i de første to måneder med videoannoncer.':
        '21 bookings at DKK 296 each in the first two months of video ads.',
      'Tallene er trukket i Skønhedsklinik Aarhus\u2019 egen annoncekonto i den periode, samarbejdet løb. Ingen af dem er annualiserede eller fremskrevne.':
        'The figures are pulled from Skønhedsklinik Aarhus\u2019 own ad account over the period we worked together. None of them are annualised or projected.',
      'Pris pr. booking': 'Cost per booking',
      '4,88x ROAS': '4.88x ROAS',
      'Bedste annonce': 'Best ad',
      'Om Skønhedsklinik Aarhus': 'About Skønhedsklinik Aarhus',
      'Skønhedsklinik Aarhus er en lokal skønhedsklinik med fokus på hudpleje og æstetiske behandlinger. Før samarbejdet kørte klinikken ingen videoannoncer, kun enkelte statiske animationer og intet betalt.':
        'Skønhedsklinik Aarhus is a local beauty clinic focused on skincare and aesthetic treatments. Before the partnership the clinic ran no video ads at all — a few static animations, and nothing paid.',
      'Klinikken manglede en creative strategi og en testbar videobank til Meta. Behandlinger er en tillidsbeslutning, så videoerne skulle både vise resultater og gøre klinikken genkendelig i lokalområdet.':
        'The clinic had no creative strategy and no testable video bank for Meta. Treatments are a trust decision, so the videos had to both show results and make the clinic recognisable locally.',
      'Vi startede med 5 organiske videoer i oktober 2025 og annoncerede fra anden runde med hele videobanken, 13 videoer i alt. Vi håndterede annonceringen i november og december 2025, hvorefter klinikken selv tog over, mens vi fortsatte videoproduktionen. Vinklerne: præsentation af klinikken, behandlingsspecifikke videoer, testimonial og en lokal vinkel fra Trøjborg.':
        'We started with 5 organic videos in October 2025 and, from the second round, advertised the whole video bank — 13 videos in all. We ran the advertising through November and December 2025, after which the clinic took it over while we carried on producing video. The angles: an introduction to the clinic, treatment-specific videos, a testimonial and a local angle from Trøjborg.',
      'Resultater 04 / Kampagneresultater (november til december 2025)': 'Results 04 / Campaign results (November to December 2025)',
      '21 bookinger til 296 kr pr. booking.': '21 bookings at DKK 296 per booking.',
      '2,25x samlet ROAS i annonceperioden.': '2.25x overall ROAS across the campaign period.',
      '4,88x ROAS på den bedste enkeltannonce, den lokale vinkel fra Trøjborg.':
        '4.88x ROAS on the single best ad, the local angle from Trøjborg.',
      'Lokale vinkler performer': 'Local angles perform',
      'Videoen med den lokale Trøjborg-vinkel gav den højeste ROAS på lavt spend. Genkendelighed i lokalområdet er et undervurderet hook.':
        'The video with the local Trøjborg angle produced the highest ROAS on low spend. Being recognisable in your own neighbourhood is an underrated hook.',
      'Én vinder kan bære kampagnen': 'One winner can carry the campaign',
      'Én video stod for størstedelen af forbruget og leverede stabilt hele perioden. Uden volumen i testen havde vi aldrig fundet den.':
        'One video took most of the spend and delivered steadily the whole way through. Without volume in the test we would never have found it.',
      'Organisk og betalt sammen fra start': 'Organic and paid together from the start',
      'De første videoer kørte organisk parallelt med annoncerne. Det gav tidlig signaldata om, hvilke vinkler der fangede.':
        'The first videos ran organically alongside the ads. That gave us early signal on which angles caught.',

      /* --- 006 Dress for Success --- */
      'Case 006 / Mode & Livsstil': 'Case 006 / Fashion & Lifestyle',
      'MODE & LIVSSTIL': 'FASHION & LIFESTYLE',
      /* "corona-rekorden" is the record set during the lockdowns, when this
         category had a captive audience online — "corona record" says nothing
         in English */
      'Slog corona-rekorden. \'Vi har aldrig haft noget, der har performet sådan her.\'':
        'Beat the lockdown record. \u201CWe have never had anything perform like this.\u201D',
      'Tallene er trukket i Dress for Success\u2019 egen annoncekonto i den periode, samarbejdet løb. Ingen af dem er annualiserede eller fremskrevne.':
        'The figures are pulled from Dress for Success\u2019 own ad account over the period we worked together. None of them are annualised or projected.',
      'Slået': 'Beaten',
      'Om Dress for Success': 'About Dress for Success',
      'Dress for Success er en dansk mode-virksomhed med fokus på stærke visuelle identiteter og sæsonbetonede kampagner. De kom til os med ambitioner om at slå deres hidtil bedste kampagneresultater.':
        'Dress for Success is a Danish fashion company built on strong visual identities and seasonal campaigns. They came to us wanting to beat their own best campaign result to date.',
      'Branchen er ekstremt konkurrencepræget på Meta, og priserne på annoncering stiger konstant. Udfordringen var at skabe creatives, der var visuelt stærke nok til at skille sig ud i et mættet feed og konvertere direkte til salg.':
        'The category is fiercely competitive on Meta, and ad prices keep climbing. The challenge was to make creatives visually strong enough to stand out in a saturated feed and convert straight to sales.',
      'Vi skabte en serie af højt polerede video-ads med stærkt visuelt storytelling og tydelige call-to-actions. Formaterne var optimeret til både feed og stories, og vi testede systematisk hooks og vinkler for at finde de vindende kombinationer.':
        'We made a series of highly polished video ads with strong visual storytelling and clear calls to action. The formats were optimised for both feed and stories, and we tested hooks and angles systematically to find the winning combinations.',
      'Resultater 04 / Kampagneresultater': 'Results 04 / Campaign results',
      'Slog virksomhedens hidtil bedste kampagneresultat, den såkaldte corona-rekord.':
        'Beat the company\u2019s best campaign result to date, the so-called lockdown record.',
      'Kunden udtalte: \'Vi har aldrig haft noget, der har performet sådan her.\'':
        'The client\u2019s own words: \u201CWe have never had anything perform like this.\u201D',
      'Markant stigning i salg og omsætning i kampagneperioden.': 'A marked rise in sales and revenue across the campaign period.',

      /* --- 007 Nadim Aesthetics --- */
      'ORGANISK VIDEO CONTENT': 'ORGANIC VIDEO CONTENT',
      'Organisk video content': 'Organic video content',
      'ORGANISK + META': 'ORGANIC + META',
      'Organisk + Meta': 'Organic + Meta',
      'Case 007 / Skønhed & Æstetik': 'Case 007 / Beauty & Aesthetics',
      'SKØNHED & ÆSTETIK': 'BEAUTY & AESTHETICS',
      '200.000 organiske visninger på 30 dage. 0 kr i annoncering.': '200,000 organic views in 30 days. DKK 0 in ad spend.',
      'Tallene er trukket i Nadim Aesthetics\u2019 egen annoncekonto i den periode, samarbejdet løb. Ingen af dem er annualiserede eller fremskrevne.':
        'The figures are pulled from Nadim Aesthetics\u2019 own ad account over the period we worked together. None of them are annualised or projected.',
      'Organiske visninger': 'Organic views',
      'Annonceringsbudget': 'Ad budget',
      'Om Nadim Aesthetics': 'About Nadim Aesthetics',
      'Nadim Aesthetics er en dansk æstetikklinik med fokus på naturlige og subtile behandlinger. Klinikken ønskede at vokse sin synlighed på sociale medier uden nødvendigvis at bruge et stort annoncebudget.':
        'Nadim Aesthetics is a Danish aesthetics clinic focused on natural, subtle treatments. The clinic wanted to grow its visibility on social media without necessarily spending a large ad budget.',
      'Udfordringen var at skabe troværdigt og engagerende videoindhold i en branche, hvor det kan være svært at kommunikere behandlingernes kvalitet og naturlighed. Klinikken havde brug for content, der stoppede scrollet og opbyggede tillid hos en ny målgruppe.':
        'The challenge was to make credible, engaging video content in a field where the quality and the subtlety of the treatments are hard to communicate. The clinic needed content that stopped the scroll and built trust with a new audience.',
      'Vi udviklede en organisk video-strategi fokuseret på autentiske behind-the-scenes og resultat-drevne videoer. Indholdet var skabt til korte videoformater som Instagram Reels med stærke hooks og visuelle kontraster, der skabte høj retention.':
        'We developed an organic video strategy built around authentic behind-the-scenes and results-driven videos. The content was made for short formats like Instagram Reels, with strong hooks and visual contrasts that produced high retention.',
      'Resultater 04 / Organisk performance': 'Results 04 / Organic performance',
      '200.000 organiske visninger på blot 30 dage.': '200,000 organic views in just 30 days.',
      'Markant stigning i profilbesøg og klinikhenvendelser.': 'A marked rise in profile visits and enquiries to the clinic.',
      'Nul kroner brugt på betalt annoncering.': 'Not a krone spent on paid advertising.'
    },

    /* attribute values that are read out but never seen */
    attr: {
      'ClicknContent forside': 'ClicknContent home',
      'Hovednavigation': 'Main navigation',
      'Mobil navigation': 'Mobile navigation',
      'Åbn menu': 'Open menu',
      'Luk menu': 'Close menu',
      'Til toppen': 'Back to top',
      'Sider': 'Pages',
      'CNC-frameworket': 'The CNC framework',
      'Udvalgte kunder': 'Selected clients',
      'Afspil video': 'Play video',
      'Sæt video på pause': 'Pause video',
      'Slå lyd til': 'Unmute',
      'Slå lyd fra': 'Mute',
      'Lydstyrke': 'Volume',
      'Kampagnevisual for Ecohus': 'Campaign visual for Ecohus',
      'Kampagnevisual for Hejslet Begravelsesforretning': 'Campaign visual for Hejslet Funeral Directors',
      'Performance pr. burst: fladt niveau før CNC, derefter ujævn stigning for hvert burst':
        'Performance per burst: flat before CNC, then an uneven climb with each burst',

      /* --- Cases: one pair per case row --- */
      'Se casen om Ecohus': 'See the Ecohus case',
      'Se casen om Lumant': 'See the Lumant case',
      'Se casen om Hejslet Begravelsesforretning': 'See the Hejslet Funeral Directors case',
      'Se casen om Boligly': 'See the Boligly case',
      'Se casen om Skønhedsklinik Aarhus': 'See the Skønhedsklinik Aarhus case',
      'Se casen om Dress for Success': 'See the Dress for Success case',
      'Se casen om Nadim Aesthetics': 'See the Nadim Aesthetics case',
      'Kampagnevisual for Lumant': 'Campaign visual for Lumant',
      'Kampagnevisual for Boligly': 'Campaign visual for Boligly',
      'Kampagnevisual for Dress for Success': 'Campaign visual for Dress for Success',
      'Kampagnevisual for Nadim Aesthetics': 'Campaign visual for Nadim Aesthetics',
      'Bag kameraet hos Skønhedsklinik Aarhus': 'Behind the scenes at Skønhedsklinik Aarhus',

      /* --- Om os --- */
      'Bag kameraet hos ClicknContent': 'Behind the scenes at ClicknContent',
      'Læs mere om Bartosz Otreba': 'Read more about Bartosz Otreba',
      'Læs mere om Kasper Olander Linder': 'Read more about Kasper Olander Linder',
      'Læs mere om Stig Stryhn Larsen': 'Read more about Stig Stryhn Larsen',
      'Luk': 'Close',

      /* --- Kontakt: form placeholders --- */
      'Dit navn': 'Your name',
      'din@email.dk': 'you@email.com',
      'Din virksomhed': 'Your company',
      'Fortæl kort om jeres situation, hvis du vil...': 'Tell us briefly about your situation, if you like...',
      'Book et intromøde med Bartosz': 'Book an intro meeting with Bartosz',

      /* --- Case detail pages --- */
      'Om casen': 'About the case'
    }
  };

  var ATTRS = ['aria-label', 'alt', 'title', 'placeholder'];
  var LANGS = ['da', 'en'];
  var STORE = 'cnc-lang';

  // the Danish original of everything we touch, so switching back is a restore
  var original = { html: new Map(), text: new Map(), attr: new Map(), meta: null };
  var current = 'da';

  var norm = function (s) { return s.replace(/\s+/g, ' ').trim(); };

  var textNodes = function () {
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        if (!node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        var tag = node.parentNode.nodeName;
        if (tag === 'SCRIPT' || tag === 'STYLE') return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var out = [], n;
    while ((n = walker.nextNode())) out.push(n);
    return out;
  };

  var toEnglish = function () {
    var missed = [];

    if (!original.meta) {
      original.meta = {
        title: document.title,
        description: (document.querySelector('meta[name="description"]') || {}).content
      };
    }
    var head = EN.meta[norm(original.meta.title)];
    var desc = document.querySelector('meta[name="description"]');
    if (head) {
      document.title = head.title;
      if (desc) desc.content = head.description;
    } else {
      missed.push('<title> ' + original.meta.title);
    }

    // innerHTML tier first — once a heading is English it can no longer match a
    // Danish key in the text tier below
    [].forEach.call(document.querySelectorAll('h1, h2, p, span, div'), function (el) {
      var key = norm(el.innerHTML);
      if (!Object.prototype.hasOwnProperty.call(EN.html, key)) return;
      if (!original.html.has(el)) original.html.set(el, el.innerHTML);
      el.innerHTML = EN.html[key];
    });

    textNodes().forEach(function (node) {
      var key = norm(node.nodeValue);
      if (Object.prototype.hasOwnProperty.call(EN.text, key)) {
        if (!original.text.has(node)) original.text.set(node, node.nodeValue);
        // the surrounding whitespace is load-bearing: "Bliv ringet op <svg>"
        node.nodeValue = node.nodeValue.replace(norm(node.nodeValue), EN.text[key]);
      } else if (/[a-zA-ZæøåÆØÅ]/.test(key)) {
        missed.push(key);
      }
    });

    [].forEach.call(document.querySelectorAll('[' + ATTRS.join('],[') + ']'), function (el) {
      ATTRS.forEach(function (name) {
        var value = el.getAttribute(name);
        if (value === null) return;
        if (!Object.prototype.hasOwnProperty.call(EN.attr, value)) return;
        if (!original.attr.has(el)) original.attr.set(el, {});
        var bag = original.attr.get(el);
        if (!(name in bag)) bag[name] = value;
        el.setAttribute(name, EN.attr[value]);
      });
    });

    // drift alarm: the dictionary is keyed on Danish source strings, so editing
    // Danish copy silently orphans its translation. Say so instead of shipping a
    // half-English page in silence.
    window.i18nMissed = missed;
    if (missed.length) console.info('[i18n] no EN string for:', missed);
  };

  var toDanish = function () {
    if (original.meta) {
      document.title = original.meta.title;
      var desc = document.querySelector('meta[name="description"]');
      if (desc && original.meta.description) desc.content = original.meta.description;
    }
    original.html.forEach(function (html, el) { el.innerHTML = html; });
    original.text.forEach(function (value, node) { node.nodeValue = value; });
    original.attr.forEach(function (bag, el) {
      Object.keys(bag).forEach(function (name) { el.setAttribute(name, bag[name]); });
    });
    // the restored nodes are the Danish ones again, so the maps are stale
    original.html = new Map();
    original.text = new Map();
    original.attr = new Map();
  };

  var apply = function (lang, remember) {
    if (LANGS.indexOf(lang) < 0 || lang === current) return;
    if (lang === 'en') toEnglish(); else toDanish();
    current = lang;
    document.documentElement.lang = lang === 'en' ? 'en' : 'da';
    [].forEach.call(document.querySelectorAll('.lang-switch button'), function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.lang === lang));
    });
    if (remember) {
      try { localStorage.setItem(STORE, lang); } catch (e) {}
      var url = new URL(location.href);
      if (lang === 'da') url.searchParams.delete('lang'); else url.searchParams.set('lang', lang);
      history.replaceState(null, '', url);
    }
  };

  [].forEach.call(document.querySelectorAll('.lang-switch button'), function (b) {
    b.addEventListener('click', function () { apply(b.dataset.lang, true); });
  });

  // ?lang= wins over the stored choice, so a link can force a language
  var wanted = new URL(location.href).searchParams.get('lang');
  if (!wanted) { try { wanted = localStorage.getItem(STORE); } catch (e) {} }
  if (wanted) apply(wanted, false);
})();
