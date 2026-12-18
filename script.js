"use strict";

/*
 * 問題データ
 *
 * answerがtrueの場合は「〇」、
 * answerがfalseの場合は「×」が正解です。
 */
const quizQuestions = [
  {
    question: "K吸収端はターゲットに依存する。",
    answer: false,
    explanation:
      "フィルタ"
  },
  {
    question: "Mo/Mo、同じ管電圧なら最高エネルギーは同じである。",
    answer: true,
    explanation:
      ""
  },
  {
    question: "同じ管電圧、Mo/MoとMo/Rhでは最高エネルギーが違う。",
    answer: false,
    explanation:
      "同じ"
  },
  {
    question: "連続X線は電子の遷移で生じる。",
    answer: false,
    explanation:
      "制動放射。減速によって失った運動エネルギーがX線として放出される。"
  },
  {
    question: "フィルタが変われば光子エネルギーは変わる。",
    answer: true,
    explanation:
      ""
  },
  {
    question: "フィルタが変われば特性X線エネルギー(keV)は変わる。",
    answer: false,
    explanation:
      "ターゲット固有のエネルギー。"
  },
  {
    question: "同一ターゲットでフイルターが変われば特性X線エネルギー(keV)も変わる。",
    answer: false,
    explanation:
      "変わらない"
  },
  {
    question: "乳腺組織の線吸収係数(20kVの時)は乳癌の線吸収係数より大きい。",
    answer: false,
    explanation:
      "小さい"
  },
  {
    question: "実焦点とはX線が陽極に当たった大きさである。",
    answer: false,
    explanation:
      "電子"
  },
  {
    question: "線吸収係数は腫瘤が0.85、乳腺組織が0.80である。",
    answer: true,
    explanation:
      ""
  },
  {
    question: "乳腺の線減弱係数は癌の線減弱係数よりわずかに低い。",
    answer: true,
    explanation:
      ""
  },
  {
    question: "K吸収端はX線が不連続になるところをいう。",
    answer: true,
    explanation:
      ""
  },
  {
    question: "特性X線Kのα、β、γの順にエネルギーが高くなる。",
    answer: true,
    explanation:
      ""
  },
  {
    question: "同じ管電圧でフィルターが違う時、最大エネルギーは変わる。",
    answer: false,
    explanation:
      "変わらない"
  },
  {
    question: "管電圧30kVの場合Mo/MoとMo/Rhでは最高エネルギーは異なる。",
    answer: false,
    explanation:
      "同じ"
  },
  {
      question: "ターゲットは同じでMoフィルターからRhフィルターに変えたとき特性X線エネルギー(keV)は変化する。",
      answer: false,
      explanation:
        "固有のエネルギー。同じ"
    },
   {
        question: "第1半価層と第2半価層は同じである。",
        answer: false,
        explanation:
          "第2半価層のほうが厚い"
  },
   {
          question: "焦点外X線は陽極接地の方が陰極接地より少ない。",
          answer: true,
          explanation:
            ""
    },
    {
          question: "焦点外X線は陽極接地より陰極接地で小さくなる。",
          answer: false,
          explanation:
            "大きくなる"
    },
    {
      question: "ヒール効果はターゲット角度が大きい、撮影距離が長いほど効果が小さい。",
      answer: true,
      explanation:
        ""
    },
    {
      question: "線吸収係数は乳腺組織の方が乳癌組織に比べて少し小さい。",
      answer: true,
      explanation:
        ""
    },
    {
      question: "粒状性は濃度分布のゆらぎである。",
      answer: true,
      explanation:
        ""
    },
    {
      question: "透過光1/10000は濃度4である。",
      answer: true,
      explanation:
        "log10000＝10の4乗：濃度4(濃度10000倍)"
    },
    {
      question: "濃度1を2枚重ねたら濃度は2になる。",
      answer: true,
      explanation:
        "log10 + log10 = 1+1 = 2"
    },
    {
      question: "写真濃度2のフィルムを2枚重ねると濃度は4になる",
      answer: true,
      explanation:
        "log100 + log100= 2+2 = 4"
    },
    {
      question: "透過率1％の写真2枚を合わせると写真濃度は0.2である。",
      answer: false,
      explanation:
        "log100 + log100 = 2+2= 4"
    },
    {
      question: "透過率が10％のフィルムと透過率が10％のフィルムを合わすと写真濃度は2になる",
      answer: true,
      explanation:
        "log10 + log10 = 1+1 = 2"
    },
    {
      question: "乳房表面の照射線量は乳腺組織平均線量より1.5から2倍大きい。",
      answer: false,
      explanation:
        "2から3倍である"
    },
    {
      question: "画素数は濃度分解能に関係しない。",
      answer: true,
      explanation:
        ""
    },
    {
      question: "画素数が大きくなるとデータ量は大きくなる。",
      answer: true,
      explanation:
        ""
    },
    {
      question: "データを圧縮するとデータ量は大きくなる。",
      answer: false,
      explanation:
        "小さくなる"
    },
    {
      question: "データ量とは「総画素数×階調(数)」である。",
      answer: true,
      explanation:
        ""
    },
    {
      question: "データ量は階調度に依存する。",
      answer: true,
      explanation:
        "必要なデータ量＝1ピクセルに必要な階調を表す。バイト数×画像全体のピクセル数"
    },
    {
      question: "マトリクスサイズが大きいとデータ量が小さくなる。",
      answer: false,
      explanation:
        "大きくなる"
    },
    {
      question: "CRの読み取りは赤色レーザーである。",
      answer: true,
      explanation:
        ""
    },
    {
      question: "CRの読み取りは緑色である。",
      answer: false,
      explanation:
        "励起レーザー光(赤色)の照射によって輝尽発光"
    },
    {
      question: "標本化は画素に変換することである。",
      answer: false,
      explanation:
        "量子化。"
    },
    {
      question: "標本化は一定間隔の画素に分ける。",
      answer: true,
      explanation:
        "一定間隔(サンプリング間隔)ごとに標本化を行う。"
    },
    {
      question: "量子モトルは粒状性に寄与する",
      answer: true,
      explanation:
        ""
    },
    {
      question: "X線量子モトルが最も影響が大きい。",
      answer: true,
      explanation:
        ""
    },
    {
      question: "線量に依存しない固有ノイズが存在する。",
      answer: true,
      explanation:
        "量子化ノイズは撮影線量に依存せず一定の値を示すため、固定ノイズと呼ばれている。"
    },
    {
      question: "量子化ノイズが支配的である",
      answer: false,
      explanation:
        "量子モトル"
    },
    {
      question: "量子化ノイズは線量が多くなると改善される。",
      answer: false,
      explanation:
        "撮影線量に依存せず一定。線量が多くなると改善されるのは「X線量子ノイズ（量子モトル）」です"
    },
    {
      question: "高線量域では構造モトルの影響が支配的である。",
      answer: true,
      explanation:
        ""
    },
    {
      question: "低線量域では構造ノイズが支配的である。",
      answer: false,
      explanation:
        "高線量域"
    },
    {
      question: "高線量域では構造モトルの影響が支配的である。",
      answer: true,
      explanation:
        ""
    },
    {
      question: "グラディエントはコントラストを表す。",
      answer: true,
      explanation:
        "階調度(コントラストを表す指標)"
    },
    {
      question: "ピクセルサイズが小さいほど解像度が悪くなる。",
      answer: false,
      explanation:
        "良くなる"
    },
    {
      question: "エリアシングは量子化で起こる。",
      answer: false,
      explanation:
        "標本化で起こる"
    },
    {
      question: "階調度を変えるとコントラストも変わる。",
      answer: true,
      explanation:
        "階調度(寛容度)：直線部分の傾き"
    },
    {
      question: "階調処理はコントラストを高くしてもラチチュードは変わらない。",
      answer: false,
      explanation:
        "変わる"
    },
    {
      question: "コントラストを良くするとラチチュードは狭くなる。",
      answer: true,
      explanation:
        ""
    },
    {
      question: "階調処理でコントラストを高くするとラチチュードは狭くなる。",
      answer: true,
      explanation:
        ""
    },
    {
      question: "階調処理にて画素値を変えてもコントラストは変わらない。",
      answer: false,
      explanation:
        "変わる"
    },
    {
      question: "階調処理で画素値レベルを高くしてもラチチュードは変わらない。",
      answer: false,
      explanation:
        "変わる"
    },
    {
      question: "CRの輝尽性蛍光体にはBaFBr：Euが使用されている。",
      answer: true,
      explanation:
        ""
    },
    {
      question: "間接変換方式FPDではX線→CsI→光→A-Si→電子→TFTに伝達される。",
      answer: true,
      explanation:
        ""
    },
    {
      question: "直接変換式FPDはアモルファスセレンで直接入射X線を電荷に変換している。",
      answer: true,
      explanation:
        ""
    },
    {
      question: "周波数処理は高周波成分を強調する。",
      answer: true,
      explanation:
        ""
    },
    {
      question: "マンモでは高周波成分を強調する周波数処理をしている。",
      answer: true,
      explanation:
        ""
    },
    {
      question: "解像度はモニタに表示される最高画素数である。",
      answer: true,
      explanation:
        ""
    },
    {
      question: "ダイナミック圧縮処理では画像容量が減少する。",
      answer: true,
      explanation:
        "画像の明るさの幅を縮小することで画像のファイルサイズを削減する技術である。"
    },
    {
      question: "CRの消去光は強い可視光を均一に照射する。",
      answer: true,
      explanation:
        ""
    },
    {
      question: "階調度はデータ量に関係ない。",
      answer: false,
      explanation:
        "依存する"
    },
    {
      question: "同じ範囲ならマトリクスサイズ大きいほうがピクセル数も多い。",
      answer: true,
      explanation:
        ""
    },
    {
      question: "同じFOVでマトリクスサイズが大きいとピクセルサイズが小さくなる。",
      answer: true,
      explanation:
        ""
    },
    {
      question: "同じ範囲ならマトリクスサイズが大きいとピクセルサイズは大きくなる。",
      answer: false,
      explanation:
        "小さくなる"
    },
    {
      question: "データ量＝縦の列数×横の列数である。",
      answer: false,
      explanation:
        "マトリクスサイズは(縦方向の列数)×(横　方向の列数)。画像のデータ量(bit)＝マトリクスサイズ(M×N)×標本化数×量子化数。"
    },
    {
      question: "標本化の後に量子化を行う。",
      answer: true,
      explanation:
        ""
    },
    {
      question: "量子モトルは粒状性に寄与する",
      answer: true,
      explanation:
        ""
    },
    {
      question: "粒状性は濃度分布のゆらぎである。",
      answer: true,
      explanation:
        ""
    },

    {
      question: "マトリクスサイズが大きいと画素サイズも大きい。",
      answer: false,
      explanation:
        "小さい"
    },
    {
      question: "マトリクスが大きいと画像データは小さくなる。",
      answer: false,
      explanation:
        "大きくなる"
    },
    {
      question: "マトリックサイズが大きいほど画素数は少ない。",
      answer: false,
      explanation:
        "多くなる。"
    },
    {
      question: "マトリクスが大きいとピクセルサイズは小さくなる。",
      answer: true,
      explanation:
        ""
    },
    {
      question: "マトリクスサイズが大きいと解像度が下がる。",
      answer: false,
      explanation:
        "上がる"
    },
    {
      question: "解像度はマトリクスサイズが大きいと良くなる。",
      answer: true,
      explanation:
        ""
    },
    {
      question: "階調処理をすると最高濃度が上がる。",
      answer: false,
      explanation:
        "無関係"
    },
    {
      question: "石灰化病変は低周波成分である。",
      answer: false,
      explanation:
        "高周波"
    },
    {
      question: "平滑化処理はノイズを低下させる。",
      answer: true,
      explanation:
        ""
    },
    {
      question: "周波数処理は鮮鋭度と粒状性を適切にする。",
      answer: true,
      explanation:
        ""
    },
    {
      question: "ヒストグラムの縦軸は度数(頻度)、横軸は画素値である。",
      answer: true,
      explanation:
        ""
    },
    {
      question: "デジタル特性曲線では相反則不軌が起こらない。",
      answer: true,
      explanation:
        ""
    },
    {
      question: "デジタル特性曲線の縦軸はピクセル値(画素値)である。",
      answer: true,
      explanation:
        ""
    },
    {
      question: "デジタル特性曲線の横軸は相対X線量(相対露光量)である。",
      answer: true,
      explanation:
        ""
    },
    {
      question: "ヒストグラムの横軸は画素値、縦軸は頻度である。",
      answer: true,
      explanation:
        ""
    },
    {
      question: "X線検出器自体の特性曲線の縦軸は相対Ｘ線量(相対露光量)である。",
      answer: true,
      explanation:
        ""
    },
    {
      question: "X線検出器自体の特性曲線の横軸は発光量または電圧である。",
      answer: true,
      explanation:
        ""
    },
    {
      question: "オーバーオール特性曲線の縦軸は濃度である。",
      answer: true,
      explanation:
        "写真濃度(最終出力値)。ディスプレイでは輝度"
    },
    {
      question: "オーバーオール特性曲線の横軸は相対X線強度の対数である。",
      answer: true,
      explanation:
        ""
    },
    {
      question: "オーバーオール特性曲線の横軸は比露光量で表す。",
      answer: true,
      explanation:
        "相対Ｘ線量(強度)の常用対数(比露光)で表す＝比露光量。"
    },
    {
      question: "モニタの性能を表す縦軸はX線量である。",
      answer: false,
      explanation:
        "ディスプレイの特性は輝度"
    },
    {
      question: "モニタ(ディスプレイ)特性曲線の縦軸は濃度である。",
      answer: true,
      explanation:
        "写真濃度または輝度"
    },
    {
      question: "モニタ(ディスプレイ)特性曲線の横軸は画素(ピクセル)値である。",
      answer: true,
      explanation:
        "約5%"
    },
      {
        question: "キャリブレーションカーブはピクセル値と写真濃度の関係を表している。",
        answer: true,
        explanation:
          "入力量(デジタル値)、出力量(写真濃度または輝度)"
      },
      {
        question: "両極接地である。",
        answer: false,
        explanation:
          "片側接地"
      },
      {
        question: "陰極側に放射(Be)窓を接地している。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "陽極側に放射(Be)窓が開口している。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "付加フィルターは外しても良い。",
        answer: false,
        explanation:
          "外さない"
      },
      {
        question: "実焦点は電子が陽極に当たった大きさである。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "ターゲットに当たった焦点面積が実焦点である。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "実効焦点はターゲットから垂直に下ろした面積である。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "ターゲットに当たった焦点面積に対して垂直に投影したものを実効焦点という。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "実効焦点はターゲットに当たった点から垂直に下した点で計測する。",
        answer: false,
        explanation:
          "面積"
      },
      {
        question: "ターゲットに当たった焦点面積に対して垂直に投影したものを実効焦点という。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "常設総ろ過は0.5mmAlまたは0.03mmMo未満であってはならない。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "常設総ろ過は0.5mmAl以上または0.03mmMo以上でなければならない。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "電動の圧迫装置は少なくても少なくとも150Nの加圧ができ、200Nを超える加圧ができないこと。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "陽極回転は1000rpm程度である。",
        answer: false,
        explanation:
          "8000から9000rpm"
      },
      {
        question: "焦点外X線は陽極接地の方が陰極接地より少ない",
        answer: true,
        explanation:
          ""
      },
      {
        question: "インバータ式X線装置は出力が安定している。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "インバータ式X線装置は位相に依らずon、offができる。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "インバータ式X線装置は管電圧の立ち上がり時間が早い。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "インバータ式X線装置はフィードバックで出力が下がりやすい。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "インバータ式X線装置は負荷が安定していてX線管球の寿命が長い。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "インバータ式X線装置は単相電源は使えない。",
        answer: false,
        explanation:
          "電源は単相または3相が用いられる"
      },
      {
        question: "インバータ式X線装置はリプル百分率は小さい。",
        answer: true,
        explanation:
          "講義では4％以下と説明。文献では5％以下。"
      },
      {
        question: "インバータ式X線装置は線質は電源位相に依存する。",
        answer: false,
        explanation:
          "依存しない。X線の線質は単相電源でも12ピーク"
      },
      {
        question: "グリッドは平行型である。",
        answer: false,
        explanation:
          "集束型グリッド、クロスグリッド。"
      },
      {
        question: "グリッド1次X線透過率は80から85％である。",
        answer: true,
        explanation:
          ""
      },

      {
        question: "グリッド一次X線透過率の限界値は60％である。",
        answer: false,
        explanation:
          "85％前後"
      },

      {
        question: "MMGの使用限界距離は一次X線透過率が60％になるまでの距離である。",
        answer: false,
        explanation:
          "85％前後"
      },

      {
        question: "モニタ全体が周囲光による反射がないように画質を確認する。",
        answer: true,
        explanation:
          ""
      },

      {
        question: "モニタはフィット表示が一番空間分解能が高い。",
        answer: false,
        explanation:
          "空間分解能が一番高いのは、映像のドットとモニタのドットを1対1で表示する「等倍表示（ドットバイドット）」です。"
      },

      {
        question: "モニタは5M以上が推奨されている。",
        answer: true,
        explanation:
          ""
      },

      {
        question: "5Mモニタのピクセルサイズは165μm である。",
        answer: true,
        explanation:
          ""
      },

      {
        question: "5Mモニタの画素ピッチは100mμである。",
        answer: false,
        explanation:
          "165μm"
      },

      {
        question: "5Mモニタの解像度(ピクセル数)は1680×2048である。",
        answer: false,
        explanation:
          "2560×2048"
      },

      {
        question: "モニタの輝度は輝度センサーと輝度安全回路で調整する。",
        answer: true,
        explanation:
          "輝度センサーが常時画面輝度を監視し、輝度データを制御回路へフィードバックすることにより高精度な輝度の安定化を行う。"
      },

      {
        question: "バックライトの輝度が上がると最高輝度、最低輝度が同じ比率で上がる。",
        answer: true,
        explanation:
          ""
      },

      {
        question: "画像診断ワークステーションは画像診断ビューアである。",
        answer: true,
        explanation:
          ""
      },

      {
        question: "空間分解能が1番良いのは実寸表示である。",
        answer: false,
        explanation:
          "ピクセル等倍"
      },

      {
        question: "ビューワはモニタと同じ画面を表示する装置である。",
        answer: false,
        explanation:
          ""
      },

      {
        question: "モニタとは画像表示システムを構成する一部である。",
        answer: true,
        explanation:
          ""
      },

      {
        question: "画像ビューアはデジタル画像を表示するためのソフトウェアである。。",
        answer: true,
        explanation:
          ""
      },

      {
        question: "モニタを使わない時は電源をOFFにしたほうが輝度が長持ちする。",
        answer: true,
        explanation:
          ""
      },

      {
        question: "医用モニターはガンマ2.2を採用している。",
        answer: false,
        explanation:
          "医用モニターは、一般的なモニターが採用している「ガンマ2.2」ではなく、医療用の国際規格である DICOM PS3.14 GSDF（Grayscale Standard Display Function）という独自の階調表示関数を採用しています"
      },

      {
        question: "シャーカステンよりモニタのほうが分解能が高い。",
        answer: false,
        explanation:
          "低い"
      },

      {
        question: "ピクセル等倍が一番空間分解能高い。",
        answer: true,
        explanation:
          ""
      },

      {
        question: "シャーカステンよりモニタのほうが鮮鋭度が高い。",
        answer: false,
        explanation:
          "低い"
      },

      {
        question: "モニタはシャーカステンより輝度が高い。",
        answer: false,
        explanation:
          "低い"
      },
      {
        question: "モニタの濃度分解能は高輝度シャウカステンのフィルムの濃度分解能に劣る。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "シャウカステンの輝度は3500cd/m2(平方メートル)以上が望ましい。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "読影室内の照度はシャウカステンの近辺では50lx以下が望ましい。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "MMG用モニタの輝度は500～600cd/m2(平方メートル)である。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "モニタ付近の照度は 10lx以下が良い。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "MMG読影室内の照度はモニタの近辺で10lx以下であることが望ましい。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "モニタの輝度均一性は30％以内である。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "最大輝度の標準偏差は10％以内である。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "最大輝度のマルチモニタ間は10％以内である。",
        answer: true,
        explanation:
          "医用画像表示用モニタにおいて、同一形式のマルチモニタ間における最大輝度の偏差（差）は10％以内"
      },
      {
        question: "輝度計は温度・気圧補正が必要である",
        answer: false,
        explanation:
          "不要"
      },
      {
        question: "CRTは視野角が広い",
        answer: true,
        explanation:
          ""
      },
      {
        question: "液晶(LCD)モニタは視野角が狭い",
        answer: true,
        explanation:
          ""
      },
      {
        question: "解像度はモニタに表示される最高画素数である。",
        answer: true,
        explanation:
          "画面解像度は慣用的にコンピュータ等のディスプレイに表示される総画素数を指す"
      },
      {
        question: "輝度比は150以上。",
        answer: false,
        explanation:
          "250以上"
      },
      {
        question: "シャウカステンの輝度は1500cd/m以上である。",
        answer: false,
        explanation:
          "3500cd/㎡以上が望ましい。"
      },
      {
        question: "圧力計は1分間連続して計測できること。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "圧力計の精度は±5N以内である。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "圧迫圧は臨床で多く用いる圧迫圧で実施する。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "圧迫板の精度管理は1年を超えない範囲で実施する。",
        answer: false,
        explanation:
          "6ヶ月に1回"
      },
      {
        question: "電動で圧迫できるのは最大180Nまでである。",
        answer: false,
        explanation:
          "200Nまでである"
      },
      {
        question: "圧迫厚の表示精度は圧迫圧100から120Nのとき±5mm以内である。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "電動の圧迫装置は少なくても120Nの加圧ができること。",
        answer: false,
        explanation:
          "少なくとも150Nの加圧ができ、200Nを超える加圧ができないこと"
      },
      {
        question: "圧迫圧の測定にはマイクロメーターを用いる。",
        answer: false,
        explanation:
          "圧力計を用いる"
      },
      {
        question: "臨床では規定の圧迫圧の範囲を超えてもよい。",
        answer: false,
        explanation:
          "超えてはいけない"
      },
      {
        question: "X線照射終了後の圧迫圧の自動解除は目視で確認する。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "圧迫板操作はデッドマン式である。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "線質(HVL)の定期管理では乳房圧迫版を外す。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "線質(HVL)の定期管理では乳房支持台の上にX線遮蔽板を置く。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "線質(HVL)の定期管理では鉛マスクで線量計の測定部の大きさまで絞り込む。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "線質(HVL)の定期管理ではX線照射モードをマニュアルに設定し大焦点を選択する。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "線質(HVL)の定期管理ではX線管球に不可を与えないため線量は最低とする。",
        answer: false,
        explanation:
          "mAs値設定は使用する線量計が適切に作動し、かつX線管装置に必要以上の不可を与えない値とする。"
      },
      {
        question: "AGD測定用半価層の測定は設定できる最小の撮影条件で行う。",
        answer: false,
        explanation:
          "臨床で用いる最も低い管電圧、適切なmAs値を設定する"
      },
      {
        question: "CNR測定用のアルミニウム板は純度99.9％以上とし、厚さは0.1mmとする。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "線質(HVL)の定期管理では厚さ0.2mmアルミニウム板をX線照射内に配置し、線量計のX線検出部を完全に覆うように配置する。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "線質(HVL)の定期管理では厚さ0.1mmのアルミニウム板をX線照射内に加えてX線照射を行い、線量計の指示値を記録する。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "線質(HVL)の定期管理では線量計の指示値がアルミニウム板のない場合の値の1/2以下になるまでアルミニウム板を追加する。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "線質(HVL)の定期管理では線量計検出器は乳房支持台胸壁端から60mm、実効中心は乳房支持台から40mmの高さに設定する。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "線質(HVL)の定期管理では絞りマスクを焦点から300mm未満の位置に配信できない場合はX線装置にできる限り近づけた位置とする。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "[X線出力の定期管理について]Ｘ線遮蔽版として1mm厚のステンレス板を用いる。",
        answer: false,
        explanation:
          "2mm厚"
      },
      {
        question: "[X線出力の定期管理について]照射野を45mm×45mmにする。",
        answer: true,
        explanation:
          "50mm以下"
      },
      {
        question: "[X線出力の定期管理について]絞りマスクを200mmに配置する。",
        answer: true,
        explanation:
          "300mm未満"
      },
      {
        question: "[X線出力の定期管理について]X線出力の再現性において5回の測定で変動係数が0.05であったので基準を満たしている",
        answer: true,
        explanation:
          "変動係数C≦0.05とする"
      },
      {
        question: "[X線出力の定期管理について]Ｘ線出力の再現性は5回計測し、その変動係数が0.05以下とする。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "[X線出力の定期管理について]線量計検出器の実効中心は支持台から胸壁端60mmのところに配置する。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "[X線出力の定期管理について]X線出力の直線性は複数のmAs値における空気カーマを算出する。",
        answer: false,
        explanation:
          "X線出力の直線性の確認は、次式から求める。mAs値あたりの線量をX1およびX2とすると、｜X1－X2｜≦0.10(X1＋X2)"
      },
      {
        question: "[X線出力の定期管理について]大焦点使用時の空気カーマ率は4.0mGy/s以上とする。",
        answer: false,
        explanation:
          "7.0mGy/s以上とする"
      },
      {
        question: "標準撮影法で病変が確認できた場合、追加撮影をしてはならない。",
        answer: false,
        explanation:
          ""
      },
      {
        question: "CNRは線量の変化に敏感である。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "被写体厚が変わるとCNRは変化する。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "[AEC作動時のCNR確認(定期管理)について]圧迫板をPMMA接するように配置する。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "[AEC作動時のCNR確認(定期管理)について]測定には0.2mmアルミニウム板を用いる。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "線量が多いほうがCNRの値が大きい。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "CNRは空間分解能を表す。",
        answer: false,
        explanation:
          "コントラスト対雑音比。"
      },
      {
        question: "[AEC作動時のCNR確認(定期管理)について]PMMA厚を変えて測定する。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "[AEC作動時のCNR確認(定期管理)について]測定には0.2mmアルミニウム板を用いる。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "CNRはmAsが大きいと大きくなる。",
        answer: true,
        explanation:
          "線量に比例する"
      },
      {
        question: "[AEC作動時のCNR確認(定期管理)について]測定の際にはAECを使用して撮影する。",
        answer: false,
        explanation:
          "マニュアルモード"
      },
      {
        question: "CNRはコントラストが高く、ノイズが少ないほど大きな値を示す。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "CNRはノイズが小さいと大きな値になる。",
        answer: true,
        explanation:
          "CNRは大きな値ほどコントラストが良くなる"
      },
      {
        question: "[画像の歪みの定期管理について]空間分解能の指標になる。",
        answer: false,
        explanation:
          "ならない"
      },
      {
        question: "[画像の歪みの定期管理について]20mmPMMAの撮影条件で撮影する。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "[画像の歪みの定期管理について]照射モードをマニュアルに設定する。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "[画像の歪みの定期管理について]圧迫板をPMMAに接するように配置する。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "[画像の歪みの定期管理について]4メッシュ以上の金網または相当品を使用する。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "[画像の歪みの定期管理について]あらかじめ20mmPMMAで測定した臨床条件で照射する。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "[画像の歪みの定期管理について]管電圧やmAs値はPMMA 20mm照射時の条件に合わせる。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "[画像の歪みの定期管理について]圧迫板を使わない。",
        answer: false,
        explanation:
          "圧迫板をPMMAに接するように配置する。"
      },
      {
        question: "[画像の歪みの定期管理について]画像に幾何学的歪みがないか目視で評価する。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "[画像の歪みの定期管理について]20mmのPMMAの上に4メッシュ以上の金網を置く。",
        answer: false,
        explanation:
          "金網を2枚のPMMA(厚さ10mm)で挟み、乳房指示台の上に置く。"
      },
      {
        question: "[画像の歪みの定期管理について]ROI内の画素値と標準偏差を求める。",
        answer: false,
        explanation:
          "目視で観察(画像に読影の支障となる歪みがなければＯＫ)"
      },
      {
        question: "[空間分解能(SCTF)の定期管理について]圧迫板を取り外し、マニュアルモードに設定する。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "[空間分解能(SCTF)の定期管理について]2、4、8 lp/mmではROIの大きさが変わるため、厳密には相互の関係はない。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "[ダイナミックレンジ(定期管理)について]目視と定量評価を行う。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "[ダイナミックレンジ(定期管理)について]0.1mmのアルミニウム板を使用する。",
        answer: false,
        explanation:
          "使用しない"
      },
      {
        question: "[ダイナミックレンジ(定期管理)について]AECで臨床に使う照射モードを選択してX線を照射する。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "[ダイナミックレンジ(定期管理)について]PMMA厚40mmのときの撮影条件に設定して照射する。",
        answer: false,
        explanation:
          "20mmのPMMA"
      },
      {
        question: "[ダイナミックレンジ(定期管理)について]目視評価は全てのステップが視認できるか確認する。",
        answer: false,
        explanation:
          "目視評価は取得した画像のステップウエッジ部分を目視で観察し、濃度あるいは輝度の差を視認できるステップ段数を求める。"
      },
      {
        question: "[ダイナミックレンジ(定期管理)について]厚さ60mmのPMMAの厚さに等価な乳房の厚さに一致するように設定する。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "[ダイナミックレンジ(定期管理)について]ステップウェッジファントムのウェッジ部は乳頭側に配置する。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "[ダイナミックレンジ(定期管理)について]ステップが視認される部分の計算はスルーして良い。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "[ダイナミックレンジ(定期管理)について]ステップが視認される部分の計算は省略してもよい。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "[ダイナミックレンジ(定期管理)について]定量評価についてステップの差が目視で視認される部分は省略して良い。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "[ダイナミックレンジ(定期管理)について]評価は適切なウインドウ幅とウィンドウレベルで行う。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "[ダイナミックレンジ(定期管理)について]定量評価はROIの準偏差が0でないステップ段数を求める。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "[ダイナミックレンジ(定期管理)について]定量評価はフィルム出力して各ステップの濃度を測定する。",
        answer: false,
        explanation:
          "定量評価はROIの 標準偏差が0でないステップ段数を求める"
      },
      {
        question: "[ダイナミックレンジ(定期管理)について]目視評価は適切なウインドウ幅とウィンドウレベルを固定し、全てのステップが視認できることを確認する。",
        answer: false,
        explanation:
          "目視評価は取得した画像のステップウエッジ部分を目視　で観察し、濃度あるいは輝度の差を視認できるステップ段数を求める。"
      },
      {
        question: "[ダイナミックレンジ(定期管理)について]WWとMLを固定して目視で全部識別できるか確認する。",
        answer: false,
        explanation:
          "目視評価は取得した画像のステップウエッジ部分を目視で観察し、濃度あるいは輝度の差を視認できるステップ段数を求める。"
      },
      {
        question: "加算的ラグはX線を照射していない場合の残像現象である。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "加算的ラグ効果の残存現象は照射する前からある。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "CRでは評価の意味がない。",
        answer: false,
        explanation:
          "評価する"
      },
      {
        question: "読影の支障となる残存現象がないことを確認する。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "乗算的ラグ効果は40mmPMMAを使用しAECで撮影する。",
        answer: false,
        explanation:
          "マニュアル"
      },
      {
        question: "グリッドの移動速度は1秒間に1往復する速さに定められている。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "周波数処理は高濃度側に対する処理である。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "加算的ラグの測定には圧迫板を使用しない。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "加算的ラグはPMMA厚40mmの時の条件で撮影する。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "[ラグ効果の定期管理について]ステンレスは0.1mmを使用する。",
        answer: false,
        explanation:
          "減弱板は厚さ0.1mm以上のタングステン、厚さ0.2mm以上のステンレス鋼、厚さ4.0mm以上のアルミニウム、又は同等の X又は同等のX線減弱物質を用いる。"
      },
      {
        question: "乗算的ラグは画像形成時の感度に影響を与える。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "乗算的ラグ効果は40mmPMMAを使用しAECで撮影する。",
        answer: false,
        explanation:
          "マニュアル"
      },
      {
        question: "乗算的ラグ効果は PMMA厚40mmを使用し、あらかじめ決められた算出式を使って計測する。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "画像表示モニタはアルコールで拭く。",
        answer: false,
        explanation:
          "線維屑の出ない清潔な柔らかい布、必要ならそれを軽く水で湿らせて使用する。"
      },
      {
        question: "[トモシンセシスついて]振り角が大きいと深さ方向の分解能が良くなる。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "[トモシンセシスついて]振り角が大きいと病変の見え方がはっきりしやすい。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "[トモシンセシスついて]振り角が大きいと構造の位置関係が分かりやすくなる。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "[トモシンセシスついて]振り角が大きいと正常乳腺の重なりがよりよく分離される。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "[トモシンセシスついて]振り角が大きいと深さ方向のぼけが減り、スライス厚が薄くなる。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "[トモシンセシスついて]振り角が大きいほど高さ(深さ)方向の情報は少なくなる。",
        answer: false,
        explanation:
          "多くなる"
      },
      {
        question: "[トモシンセシスついて]画素サイズで決まる面内分解能(X－Y方向)はほとんど変わらない。",
        answer: true,
        explanation:
          ""
      },
      {
        question: "[トモシンセシスついて]ビニング処理により分解能が良くなる。",
        answer: false,
        explanation:
          "低下する。細かい構造が平均化されてしまい、微小構造を区別できなくなる"
      },
      {
        question: "[トモシンセシスついて]合成2D画像は2D画像とトモシンセシス画像を再構成して画像生成する。",
        answer: false,
        explanation:
          "トモシンセシスで得た3D断層データを元にコンピュータ処理でつくられた2D画像"
      },





];






/*
 * 現在のゲームで使用する問題
 * ゲーム開始時にquizQuestionsをシャッフルして設定します。
 */
let gameQuestions = [];

// 画面要素
const titleScreen = document.getElementById("title-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const startButton = document.getElementById("start-button");
const nextButton = document.getElementById("next-button");
const backToTitleButton = document.getElementById(
  "back-to-title-button"
);

const questionNumberElement = document.getElementById("question-number");
const scoreElement = document.getElementById("score");
const questionTextElement = document.getElementById("question-text");
const progressBarElement = document.getElementById("progress-bar");

const answerButtons = document.querySelectorAll(".answer-button");

const feedbackElement = document.getElementById("feedback");
const answerResultElement = document.getElementById("answer-result");
const correctAnswerElement = document.getElementById("correct-answer");
const explanationElement = document.getElementById("explanation");

const resultHeadingElement = document.getElementById("result-heading");
const resultSummaryElement = document.getElementById("result-summary");

const incorrectButton = document.getElementById("incorrect-button");
const incorrectListContainer = document.getElementById(
  "incorrect-list-container"
);
const incorrectListElement = document.getElementById("incorrect-list");

// ゲームの状態
let currentQuestionIndex = 0;
let score = 0;
let incorrectQuestions = [];
let hasAnswered = false;

const screens = [
  titleScreen,
  quizScreen,
  resultScreen
];

/**
 * 問題をランダムな順番に並び替える
 *
 * 元のquizQuestionsは変更せず、
 * コピーした配列をシャッフルします。
 */
function shuffleQuestions(questions) {
  const shuffledQuestions = [...questions];

  // Fisher-Yatesシャッフル
  for (
    let i = shuffledQuestions.length - 1;
    i > 0;
    i -= 1
  ) {
    const randomIndex = Math.floor(Math.random() * (i + 1));

    [
      shuffledQuestions[i],
      shuffledQuestions[randomIndex]
    ] = [
      shuffledQuestions[randomIndex],
      shuffledQuestions[i]
    ];
  }

  return shuffledQuestions;
}

/**
 * trueなら〇、falseなら×を返す
 */
function formatAnswer(answer) {
  return answer ? "〇" : "×";
}

/**
 * 指定した画面だけを表示する
 */
function showScreen(screenToShow) {
  screens.forEach((screen) => {
    screen.hidden = screen !== screenToShow;
  });
}

/**
 * ゲームの状態を初期化する
 */
function resetGame() {
  currentQuestionIndex = 0;
  score = 0;
  incorrectQuestions = [];
  gameQuestions = [];
  hasAnswered = false;

  incorrectListElement.replaceChildren();
  incorrectListContainer.hidden = true;
  incorrectButton.setAttribute("aria-expanded", "false");

  updateIncorrectButtonText();
}

/**
 * 不正解問題ボタンの文言を更新する
 */
function updateIncorrectButtonText() {
  const count = incorrectQuestions.length;

  if (incorrectListContainer.hidden) {
    incorrectButton.textContent =
      `不正解だった問題を見る（${count}問）`;
  } else {
    incorrectButton.textContent =
      `不正解だった問題を隠す（${count}問）`;
  }
}

/**
 * 現在の問題を表示する
 */
function renderQuestion() {
  const currentQuestion =
    gameQuestions[currentQuestionIndex];

  if (!currentQuestion) {
    return;
  }

  hasAnswered = false;

  questionNumberElement.textContent =
    `第${currentQuestionIndex + 1}問 / ${gameQuestions.length}問`;

  scoreElement.textContent = `正解数: ${score}`;

  questionTextElement.textContent =
    currentQuestion.question;

  const progressPercent =
    ((currentQuestionIndex + 1) / gameQuestions.length) * 100;

  progressBarElement.style.width =
    `${progressPercent}%`;

  progressBarElement.setAttribute(
    "aria-valuemax",
    String(gameQuestions.length)
  );

  progressBarElement.setAttribute(
    "aria-valuenow",
    String(currentQuestionIndex + 1)
  );

  progressBarElement.setAttribute(
    "aria-valuetext",
    `全${gameQuestions.length}問中 ${currentQuestionIndex + 1}問目`
  );

  // 回答ボタンを初期状態に戻す
  answerButtons.forEach((button) => {
    button.disabled = false;
    button.classList.remove(
      "is-correct",
      "is-incorrect"
    );
    button.setAttribute("aria-pressed", "false");
  });

  // 解説を非表示にする
  feedbackElement.hidden = true;
  feedbackElement.classList.remove(
    "is-correct",
    "is-incorrect"
  );

  answerResultElement.textContent = "";
  correctAnswerElement.textContent = "";
  explanationElement.textContent = "";

  // 最後の問題だけボタンの文言を変更する
  if (currentQuestionIndex === gameQuestions.length - 1) {
    nextButton.textContent = "結果を見る";
  } else {
    nextButton.textContent = "次の問題";
  }

  nextButton.hidden = true;

  questionTextElement.focus({
    preventScroll: true
  });
}

/**
 * 回答を処理する
 */
function handleAnswer(selectedAnswer) {
  // 一度回答した後は、再回答できないようにする
  if (hasAnswered) {
    return;
  }

  const currentQuestion =
    gameQuestions[currentQuestionIndex];

  if (!currentQuestion) {
    return;
  }

  hasAnswered = true;

  const isCorrect =
    selectedAnswer === currentQuestion.answer;

  if (isCorrect) {
    score += 1;
  } else {
    incorrectQuestions.push({
      questionNumber: currentQuestionIndex + 1,
      question: currentQuestion.question,
      userAnswer: selectedAnswer,
      correctAnswer: currentQuestion.answer,
      explanation: currentQuestion.explanation
    });
  }

  // 回答ボタンを無効化し、正解・不正解を表示する
  answerButtons.forEach((button) => {
    const buttonAnswer =
      button.dataset.answer === "true";

    button.disabled = true;

    button.setAttribute(
      "aria-pressed",
      String(buttonAnswer === selectedAnswer)
    );

    // 正解のボタン
    if (buttonAnswer === currentQuestion.answer) {
      button.classList.add("is-correct");
    }

    // ユーザーが選んだ不正解のボタン
    if (buttonAnswer === selectedAnswer && !isCorrect) {
      button.classList.add("is-incorrect");
    }
  });

  // 正解・解説を表示する
  if (isCorrect) {
    answerResultElement.textContent = "正解です！";
    feedbackElement.classList.add("is-correct");
  } else {
    answerResultElement.textContent = "不正解です。";
    feedbackElement.classList.add("is-incorrect");
  }

  correctAnswerElement.textContent =
    formatAnswer(currentQuestion.answer);

  explanationElement.textContent =
    currentQuestion.explanation;

  feedbackElement.hidden = false;

  scoreElement.textContent = `正解数: ${score}`;

  nextButton.hidden = false;
}

/**
 * 次の問題、または結果画面へ進む
 */
function goToNextQuestion() {
  // 回答前は次へ進めない
  if (!hasAnswered) {
    return;
  }

  if (currentQuestionIndex < gameQuestions.length - 1) {
    currentQuestionIndex += 1;
    renderQuestion();
  } else {
    showResult();
  }
}

/**
 * 結果画面を表示する
 */
function showResult() {
  const totalQuestions = gameQuestions.length;

  const percentage =
    totalQuestions === 0
      ? 0
      : Math.round((score / totalQuestions) * 100);

  resultSummaryElement.textContent =
    `${totalQuestions}問中 ${score}問正解でした。` +
    `正解率は${percentage}%です。`;

  incorrectListContainer.hidden = true;
  incorrectButton.setAttribute("aria-expanded", "false");

  updateIncorrectButtonText();

  showScreen(resultScreen);

  resultHeadingElement.focus({
    preventScroll: true
  });
}

/**
 * 不正解だった問題の一覧を作成する
 */
function renderIncorrectQuestions() {
  incorrectListElement.replaceChildren();

  if (incorrectQuestions.length === 0) {
    const listItem = document.createElement("li");

    listItem.className = "no-incorrect";
    listItem.textContent =
      "全問正解です。不正解だった問題はありません。";

    incorrectListElement.appendChild(listItem);
    return;
  }

  incorrectQuestions.forEach((item) => {
    const listItem = document.createElement("li");

    const questionElement = document.createElement("p");
    questionElement.className = "incorrect-question";
    questionElement.textContent =
      `第${item.questionNumber}問：${item.question}`;

    const detailElement = document.createElement("p");
    detailElement.className = "incorrect-detail";
    detailElement.textContent =
      `あなたの回答：${formatAnswer(item.userAnswer)}　` +
      `正解：${formatAnswer(item.correctAnswer)}`;

    const explanationElement = document.createElement("p");
    explanationElement.className = "incorrect-explanation";
    explanationElement.textContent =
      `解説：${item.explanation}`;

    listItem.append(
      questionElement,
      detailElement,
      explanationElement
    );

    incorrectListElement.appendChild(listItem);
  });
}

/**
 * クイズを開始する
 */
function startQuiz() {
  resetGame();

  // ゲーム開始時に問題をランダムな順番にする
  gameQuestions = shuffleQuestions(quizQuestions);

  if (gameQuestions.length === 0) {
    questionTextElement.textContent =
      "問題が登録されていません。";

    showScreen(quizScreen);
    return;
  }

  showScreen(quizScreen);
  renderQuestion();
}

/**
 * スタートボタン
 */
startButton.addEventListener("click", startQuiz);

/**
 * 〇×ボタン
 */
answerButtons.forEach((button) => {
  button.addEventListener("click", (event) => {
    const selectedAnswer =
      event.currentTarget.dataset.answer === "true";

    handleAnswer(selectedAnswer);
  });
});

/**
 * 次の問題ボタン
 */
nextButton.addEventListener("click", goToNextQuestion);

/**
 * 不正解問題の表示・非表示ボタン
 */
incorrectButton.addEventListener("click", () => {
  const willShow = incorrectListContainer.hidden;

  if (willShow) {
    renderIncorrectQuestions();
  }

  incorrectListContainer.hidden = !willShow;

  incorrectButton.setAttribute(
    "aria-expanded",
    String(willShow)
  );

  updateIncorrectButtonText();
});

/**
 * 最初に戻るボタン
 */
backToTitleButton.addEventListener("click", () => {
  resetGame();
  showScreen(titleScreen);
  startButton.focus();
});
