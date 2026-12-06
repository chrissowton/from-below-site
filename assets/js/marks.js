/* From Below — marks: a flag for every country, and a drawn icon for every echo, pathway and thread.
   Flags: assets/flags/flags.webp, one picture of every flag, made from the flag-icons set (MIT licence, see assets/flags/LICENSE-flag-icons.txt).
   Icons: drawn for this site on a 24-unit grid, in the same line style as the section icons. */
(function () {
  "use strict";
  const FB = window.FB; if (!FB) return;
  const esc = FB.esc;
  const CODE = {"Afghanistan":"af","Albania":"al","Algeria":"dz","Angola":"ao","Argentina":"ar","Armenia":"am","Australia":"au","Austria":"at","Azerbaijan":"az","Bahamas":"bs","Bahrain":"bh","Bangladesh":"bd","Barbados":"bb","Belarus":"by","Belgium":"be","Belize":"bz","Benin":"bj","Bhutan":"bt","Bolivia":"bo","Bosnia and Herzegovina":"ba","Botswana":"bw","Brazil":"br","Brunei":"bn","Bulgaria":"bg","Burkina Faso":"bf","Burundi":"bi","Cambodia":"kh","Cameroon":"cm","Canada":"ca","Central African Republic":"cf","Chad":"td","Chile":"cl","China":"cn","Colombia":"co","Congo":"cg","Costa Rica":"cr","Croatia":"hr","Cuba":"cu","Curaçao":"cw","Cyprus":"cy","Czechia":"cz","Côte d'Ivoire":"ci","DR Congo":"cd","Denmark":"dk","Djibouti":"dj","Dominican Republic":"do","Ecuador":"ec","Egypt":"eg","El Salvador":"sv","Equatorial Guinea":"gq","Eritrea":"er","Estonia":"ee","Eswatini":"sz","Ethiopia":"et","Fiji":"fj","Finland":"fi","France":"fr","French Polynesia":"pf","Gabon":"ga","Gambia":"gm","Georgia":"ge","Germany":"de","Ghana":"gh","Greece":"gr","Greenland":"gl","Guadeloupe":"gp","Guatemala":"gt","Guinea":"gn","Guinea-Bissau":"gw","Guyana":"gy","Haiti":"ht","Honduras":"hn","Hungary":"hu","Iceland":"is","India":"in","Indonesia":"id","Iran":"ir","Iraq":"iq","Ireland":"ie","Israel":"il","Italy":"it","Jamaica":"jm","Japan":"jp","Jordan":"jo","Kazakhstan":"kz","Kenya":"ke","Kosovo":"xk","Kuwait":"kw","Kyrgyzstan":"kg","Laos":"la","Latvia":"lv","Lebanon":"lb","Lesotho":"ls","Liberia":"lr","Libya":"ly","Lithuania":"lt","Luxembourg":"lu","Madagascar":"mg","Malawi":"mw","Malaysia":"my","Maldives":"mv","Mali":"ml","Malta":"mt","Marshall Islands":"mh","Martinique":"mq","Mauritania":"mr","Mauritius":"mu","Mexico":"mx","Moldova":"md","Mongolia":"mn","Montenegro":"me","Morocco":"ma","Mozambique":"mz","Myanmar":"mm","Namibia":"na","Nepal":"np","Netherlands":"nl","New Caledonia":"nc","New Zealand":"nz","Nicaragua":"ni","Niger":"ne","Nigeria":"ng","North Korea":"kp","North Macedonia":"mk","Norway":"no","Oman":"om","Pakistan":"pk","Palestine":"ps","Panama":"pa","Papua New Guinea":"pg","Paraguay":"py","Peru":"pe","Philippines":"ph","Poland":"pl","Portugal":"pt","Puerto Rico":"pr","Qatar":"qa","Romania":"ro","Russia":"ru","Rwanda":"rw","Samoa":"ws","Saudi Arabia":"sa","Senegal":"sn","Serbia":"rs","Sierra Leone":"sl","Singapore":"sg","Slovakia":"sk","Slovenia":"si","Solomon Islands":"sb","Somalia":"so","South Africa":"za","South Korea":"kr","South Sudan":"ss","Spain":"es","Sri Lanka":"lk","Sudan":"sd","Suriname":"sr","Sweden":"se","Switzerland":"ch","Syria":"sy","Taiwan":"tw","Tajikistan":"tj","Tanzania":"tz","Thailand":"th","Timor-Leste":"tl","Togo":"tg","Tonga":"to","Trinidad and Tobago":"tt","Tunisia":"tn","Turkmenistan":"tm","Uganda":"ug","Ukraine":"ua","United Arab Emirates":"ae","United Kingdom":"gb","United States":"us","Uruguay":"uy","Uzbekistan":"uz","Vanuatu":"vu","Venezuela":"ve","Vietnam":"vn","Western Sahara":"eh","Yemen":"ye","Zambia":"zm","Zimbabwe":"zw","Turkey":"tr"};
  FB.flagCode = c => CODE[c] || "";
  /* all the flags are in one picture, assets/flags/flags.webp, in a grid */
  const SPRITE = ["ae","af","al","am","ao","ar","at","au","az","ba","bb","bd","be","bf","bg","bh","bi","bj","bn","bo","br","bs","bt","bw","by","bz","ca","cd","cf","cg","ch","ci","cl","cm","cn","co","cr","cu","cw","cy","cz","de","dj","dk","do","dz","ec","ee","eg","eh","er","es","et","fi","fj","fr","ga","gb","ge","gh","gl","gm","gn","gp","gq","gr","gt","gw","gy","hn","hr","ht","hu","id","ie","il","in","iq","ir","is","it","jm","jo","jp","ke","kg","kh","kp","kr","kw","kz","la","lb","lk","lr","ls","lt","lu","lv","ly","ma","md","me","mg","mh","mk","ml","mm","mn","mq","mr","mt","mu","mv","mw","mx","my","mz","na","nc","ne","ng","ni","nl","no","np","nz","om","pa","pe","pf","pg","ph","pk","pl","pr","ps","pt","py","qa","ro","rs","ru","rw","sa","sb","sd","se","sg","si","sk","sl","sn","so","sr","ss","sv","sy","sz","td","tg","th","tj","tl","tm","tn","to","tr","tt","tw","tz","ua","ug","us","uy","uz","ve","vn","vu","ws","xk","ye","za","zm","zw"], SC = 14, SR = 14;
  FB.flag = (c, cls = "flag") => {
    const i = SPRITE.indexOf(CODE[c]); if (i < 0) return "";
    const x = (i % SC) / (SC - 1) * 100, y = Math.floor(i / SC) / (SR - 1) * 100;
    return `<span class="${cls} flagsp" style="background-position:${x.toFixed(3)}% ${y.toFixed(3)}%" aria-hidden="true"></span>`;
  };

  const P = {
    echo: {
      fruit: '<path d="M2.5 5h2.6l2 10.5h10.6l2.3-7.5H6"/><circle cx="9" cy="19.2" r="1.5"/><circle cx="16.5" cy="19.2" r="1.5"/><circle cx="10.6" cy="11.3" r="1.7"/><circle cx="14.6" cy="11.3" r="1.7"/>',
      hungry: '<path d="M3 11h18a9 7.5 0 0 1-18 0z"/><path d="M8 21h8"/><path d="M15.5 3 13 11"/><path d="M18.5 4.5 16.5 11"/>',
      standstill: '<circle cx="12" cy="12" r="9"/><path d="M9.8 8.5v7M14.2 8.5v7"/>',
      theday: '<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/><circle cx="12" cy="15" r="2.4"/>',
      camp: '<path d="M2 20 7.5 9 13 20z"/><path d="M7.5 20v-4"/><path d="M11.5 20 16.5 11 22 20"/><path d="M7.5 9V4.5l3 1.2-3 1.3"/>',
      medium: '<path d="M4 5h12v14H6a2 2 0 0 1-2-2z"/><path d="M16 9h4v8a2 2 0 0 1-2 2h-2"/><path d="M7 9l6 6M13 9l-6 6"/>',
      bread: '<path d="M4.5 12a7.5 5 0 0 1 15 0v6a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 18z"/><path d="M8.5 9.5 10 12M12 8.8l1.5 2.7M15.5 9.5 17 12"/>',
      polltax: '<circle cx="9" cy="7.5" r="3.2"/><path d="M2.5 20c0-3.8 2.9-6.3 6.5-6.3 1.6 0 3 .5 4.1 1.3"/><circle cx="17.5" cy="16.5" r="4"/><path d="M17.5 14.5v4"/>',
      mask: '<path d="M2.5 9.5c2.2-2.2 6.3-2.2 9.5 0 3.2-2.2 7.3-2.2 9.5 0-.4 4.2-2.8 6.3-5.4 6.3-1.9 0-3.1-1-4.1-2.6-1 1.6-2.2 2.6-4.1 2.6-2.6 0-5-2.1-5.4-6.3z"/><circle cx="7.6" cy="11.2" r="1.3"/><circle cx="16.4" cy="11.2" r="1.3"/>',
      land: '<path d="M12 3v10.5"/><path d="M9.5 3h5"/><path d="M8.5 13.5h7v3a3.5 3.5 0 0 1-7 0z"/><path d="M2.5 21h19"/>',
      insult: '<path d="M4 4.5h16v10.5H10l-4.5 4v-4H4z"/><path d="M12 7.3v4"/><path d="M12 13.2v.01"/>',
      cloth: '<path d="M6.5 3.5h11M6.5 20.5h11"/><path d="M8.5 3.5v17M15.5 3.5v17"/><path d="M8.5 7.5l7 2.5M8.5 11.5l7 2.5M8.5 15.5l7 2"/>',
      assemblies: '<circle cx="12" cy="12" r="2.2"/><circle cx="12" cy="4" r="1.7"/><circle cx="19.6" cy="9.5" r="1.7"/><circle cx="16.7" cy="18.5" r="1.7"/><circle cx="7.3" cy="18.5" r="1.7"/><circle cx="4.4" cy="9.5" r="1.7"/>',
      debts: '<path d="M5 3h14v18l-2.3-1.5-2.4 1.5-2.3-1.5-2.3 1.5-2.4-1.5L5 21z"/><path d="M8.5 7.5h7M8.5 11h7M8.5 14.5h4"/>',
      emptyland: '<path d="M2.5 20.5h19"/><path d="M5 20.5V9l1.5-2L8 9v11.5M16 20.5V9l1.5-2L19 9v11.5"/><path d="M8 12h8M8 16h8"/>',
      freedomprice: '<path d="M3.5 13a4 4 0 1 0 8 0 4 4 0 0 0-8 0"/><path d="M11.5 13h1.5"/><path d="M16 9.4A4 4 0 1 1 15 16"/><path d="M14.5 6.2 13.8 3.5M17.8 6.6l1.7-2M11.5 7.2 9.8 5.4"/>',
      tobacco: '<path d="M4.5 19.5C4.5 10.5 10 4.5 19.5 4.5c0 9.5-6 15-15 15z"/><path d="M4.5 19.5 14 10"/><path d="M9 15h4M11.5 12.5h3.5"/>',
      unbeaten: '<path d="M8.5 21.5h7"/><path d="M9.5 21.5 8.5 12h7l-1 9.5"/><path d="M7.5 12h9"/><path d="M12 9.5c-2.4-1.6-2.4-4 0-7 2.4 3 2.4 5.4 0 7z"/>',
      maroonqueen: '<path d="M2 20.5 9 7.5l4.2 7.3L16 10.5l6 10z"/><path d="M6.8 11.6 9 13l2.2-1.4"/>',
      shun: '<circle cx="12" cy="12" r="9"/><path d="M5.6 5.6l12.8 12.8"/>',
      unexpected: '<path d="M4.5 19.5 15 9"/><circle cx="16.8" cy="7.2" r="2.4"/><path d="M19.5 2.8c1.2 1 1.6 2.2 1.1 3.6"/>',
      atthedoor: '<path d="M6 21V3.5h12V21"/><path d="M2.5 21h19"/><circle cx="14.8" cy="12.5" r="1"/>',
      candles: '<path d="M9.5 10.5h5v10.5h-5z"/><path d="M12 10.5V8.5"/><path d="M12 7.8c-1.7-1-1.7-2.9 0-4.8 1.7 1.9 1.7 3.8 0 4.8z"/><path d="M6.5 21h11"/>',
      mothers: '<circle cx="12" cy="10" r="3.4"/><path d="M5.5 14C5.5 6.5 8.5 3 12 3s6.5 3.5 6.5 11"/><path d="M18.5 14l-2.2-1.6M5.5 14l2.2-1.6"/><path d="M5.5 21c.6-3.2 3.1-5.3 6.5-5.3s5.9 2.1 6.5 5.3"/>',
      freehills: '<path d="M2 20.5 8 9l3.5 6"/><path d="M8.5 20.5 14.5 7l7.5 13.5z"/><path d="M14.5 7V3l3 1.2-3 1.3"/>',
      shotforpay: '<path d="M4 20.5h16"/><path d="M6 20.5V11l6-5.5 6 5.5v9.5"/><path d="M10 20.5v-5h4v5"/><path d="M14.5 3.5l2.5 2.5M9.5 3.5 7 6"/>',
      schoollaw: '<path d="M2.5 9.5 12 5l9.5 4.5L12 14z"/><path d="M6.5 11.5v4.5c3 2.4 8 2.4 11 0v-4.5"/><path d="M21.5 9.5v5"/>',
      bannedmeeting: '<path d="M3 11h4l9-5v12l-9-5H3z"/><path d="M7 13l1.5 6h2.5l-1-5"/><path d="M18 8.5l3.5 7M21.5 8.5 18 15.5"/>'
    },
    path: {
      vote: '<path d="M4 11h16v9.5H4z"/><path d="M9 15h6"/><path d="M7.5 11V3.5h9V11"/><path d="M10 7.3l1.5 1.5 2.7-2.8"/>',
      women: '<circle cx="12" cy="8.5" r="5.2"/><path d="M12 13.7v7.8M8.8 18h6.4"/>',
      empire: '<path d="M10 14.5 7.2 17.3a3 3 0 0 1-4.3-4.2l2.9-2.9a3 3 0 0 1 4.2 0"/><path d="M14 9.5l2.8-2.8a3 3 0 0 1 4.3 4.2l-2.9 2.9a3 3 0 0 1-4.2 0"/><path d="M12 3.5v2.5M3.5 6l2 1.7M20.5 18l-2-1.7M12 20.5V18"/>',
      nonviolence: '<path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V11"/><path d="M11 10.5V4a1.5 1.5 0 0 1 3 0v7"/><path d="M14 10.5V6a1.5 1.5 0 0 1 3 0v8a7 7 0 0 1-7 7h-.4a6.6 6.6 0 0 1-5-2.3L3 14.6a1.5 1.5 0 0 1 2.5-1.6L8 15.5"/>',
      workers: '<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="6.5"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>',
      land: '<path d="M12 21v-8.5"/><path d="M12 12.5C12 8 8.8 5.5 4.5 5.5c0 4.3 3.2 7 7.5 7z"/><path d="M12 15.5c0-4.2 3.2-6.8 7.5-6.8 0 4.2-3.3 6.8-7.5 6.8z"/><path d="M7 21h10"/>',
      language: '<path d="M3 4.5h11v8.5H8.2L5 16v-3H3z"/><path d="M14 9h7v8.5h-2v3l-3.2-3H11V13"/>',
      disability: '<circle cx="13.5" cy="4.5" r="1.7"/><path d="M12.8 8.2 12 14h5.5l2 5.5"/><path d="M12.4 11h4.6"/><path d="M9 10.6A5.3 5.3 0 1 0 15.6 18"/>',
      slavery: '<path d="M3.5 14.5a4 4 0 1 0 8 0 4 4 0 0 0-8 0"/><path d="M11.5 14.5h2"/><path d="M16 10.6a4 4 0 1 1-1.8 7.5"/><path d="M12 8.5 10.8 5.5M15 8l1.6-2.7M8.6 9.5 6.3 7.4"/>',
      disappeared: '<circle cx="12" cy="7" r="3.6" stroke-dasharray="2.2 2"/><path d="M4.5 21c0-4.4 3.4-7.5 7.5-7.5s7.5 3.1 7.5 7.5" stroke-dasharray="2.2 2"/>',
      early: '<path d="M12 9.5V21.5"/><path d="M7 2.5v4a5 5 0 0 0 10 0v-4"/><path d="M12 2.5v9"/>',
      indigenous: '<path d="M20 3.5C11.5 3.5 5.5 9.5 5.5 18L3.5 20.5"/><path d="M20 3.5c0 8.5-6 14.5-14.5 14.5"/><path d="M9.5 14.5l3.5-.8M11.5 11.2l4.6-.9M14.3 8.2l3.6-.8"/>',
      recent: '<rect x="6.5" y="3" width="10" height="18" rx="2"/><path d="M10.5 18h2"/><path d="M19.2 8a4.4 4.4 0 0 1 0 5.5M21.5 5.8a7.6 7.6 0 0 1 0 10"/>',
      britain: '<path d="M5 3.5h10.5l3.5 3.5v13.5H5z"/><path d="M15.5 3.5V7H19"/><path d="M8 11h8M8 14h8M8 17h5"/>',
      industry: '<path d="M3 21V11l5 3V11l5 3V11l5 3V4h3v17z"/><path d="M7 18h2M12 18h2M17 18h2"/>',
      y1848: '<path d="M5 21.5V3"/><path d="M5 3.5h12l-2.5 3.5L17 10.5H5"/><path d="M3 21.5h6"/><path d="M12 21.5l3-5 3 5M13.2 19.5h3.6"/>',
      britempire: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.6 2.4 3.8 5.4 3.8 8.5S14.6 18.1 12 20.5M12 3.5C9.4 5.9 8.2 8.9 8.2 12s1.2 6.1 3.8 8.5"/><path d="M5.5 5.5l13 13"/>',
      nazism: '<path d="M12 21.5v-8"/><path d="M12 13.5c-2.8 0-4.5-1.9-4.5-4.3C7.5 6.2 9.6 3.5 12 2.5c2.4 1 4.5 3.7 4.5 6.7 0 2.4-1.7 4.3-4.5 4.3z"/><path d="M12 17.5c-1.6-1.6-3.6-2-5.5-1.7M12 19c1.6-1.6 3.6-2 5.5-1.7"/>',
      russia: '<path d="M12 2.5l2.6 5.6 6 .7-4.5 4.1 1.2 6-5.3-3-5.3 3 1.2-6-4.5-4.1 6-.7z"/>',
      ironcurtain: '<path d="M3 20.5V5.5h18v15"/><path d="M3 9.5h18M3 14.5h18M8 5.5v4M16 5.5v4M12 9.5v5M6 14.5v6M18 14.5v6"/><path d="M11 14.5l1.5 2-1 2 1.5 2"/>',
      civilrights: '<path d="M4.5 3.5h15v8.5h-15z"/><path d="M12 12v9.5"/><path d="M8 7.8h8"/><path d="M9 21.5h6"/>',
      ourtime: '<rect x="7" y="2.5" width="10" height="19" rx="2"/><path d="M11 18.5h2"/><path d="M3.5 8.5v4.5h2l3 2V6.5l-3 2z"/>'
    },
    thread: {
      nonviolence: '<circle cx="13.5" cy="4" r="1.8"/><path d="M10 21.5l2.2-6.3-2.2-3 2-4.2 3.2 3H19"/><path d="M12.2 15.2l3.3 6.3"/><path d="M8.5 3v18.5"/><path d="M8.5 10.5l2.5-1.7"/>',
      abolition: '<path d="M10 14.5 7.2 17.3a3 3 0 0 1-4.3-4.2l2.9-2.9a3 3 0 0 1 4.2 0"/><path d="M14 9.5l2.8-2.8a3 3 0 0 1 4.3 4.2l-2.9 2.9a3 3 0 0 1-4.2 0"/><path d="M8.5 5.5 9.5 8M5 9h2.5M15.5 18.5l-1-2.5M19 15h-2.5"/>',
      pride: '<path d="M2.5 19a9.5 9.5 0 0 1 19 0"/><path d="M6 19a6 6 0 0 1 12 0"/><path d="M9.5 19a2.5 2.5 0 0 1 5 0"/>',
      baltic: '<circle cx="5" cy="6" r="1.8"/><circle cx="12" cy="6" r="1.8"/><circle cx="19" cy="6" r="1.8"/><path d="M5 8.5v6M12 8.5v6M19 8.5v6"/><path d="M5 11h14"/><path d="M3.8 21 5 14.5 6.2 21M10.8 21 12 14.5 13.2 21M17.8 21 19 14.5 20.2 21"/>',
      arabspring: '<path d="M3 9.8v4.4h3.3l8.2 4.3V5.5L6.3 9.8z"/><path d="M6.3 14.2l1.6 5.3h2.6l-1.2-4.4"/><path d="M17.8 9a4.2 4.2 0 0 1 0 6M20.3 6.8a7.5 7.5 0 0 1 0 10.4"/>',
      chartism: '<path d="M8 3.5h11v13"/><path d="M8 3.5a2 2 0 0 0-2 2v14a1.5 1.5 0 0 0 3 0V18h12v1.5a1.5 1.5 0 0 1-1.5 1.5H7.5"/><path d="M10.5 8h6M10.5 11h6M10.5 14h4"/>',
      mothers: '<circle cx="12" cy="10" r="3.4"/><path d="M5.5 14C5.5 6.5 8.5 3 12 3s6.5 3.5 6.5 11"/><path d="M18.5 14l-2.2-1.6M5.5 14l2.2-1.6"/><path d="M5.5 21c.6-3.2 3.1-5.3 6.5-5.3s5.9 2.1 6.5 5.3"/>',
      satyagraha: '<circle cx="9.5" cy="12" r="6.5"/><circle cx="9.5" cy="12" r="1.3"/><path d="M9.5 5.5v13M3 12h13M4.9 7.4l9.2 9.2M14.1 7.4l-9.2 9.2"/><path d="M16 12h5.5M20 9.5v5"/>',
      civilrights: '<path d="M4.5 3.5h15v8.5h-15z"/><path d="M12 12v9.5"/><path d="M8 7.8h8"/><path d="M9 21.5h6"/>',
      carnation: '<path d="M12 21.5V11"/><path d="M12 11c-3.2 0-5.3-2-5.3-4.3 1.6 0 2.6-1 2.6-2.6C11 4.6 11.5 3.6 12 2.5c.5 1.1 1 2.1 2.7 1.6 0 1.6 1 2.6 2.6 2.6C17.3 9 15.2 11 12 11z"/><path d="M12 16.5c-1.8-1.8-3.8-2-5.2-1.2M12 18.5c1.8-1.8 3.8-2 5.2-1.2"/>',
      justice: '<path d="M12 3v18M7.5 21h9M4.5 6h15"/><path d="M4.5 6 2 12.5a2.6 2.6 0 0 0 5 0z"/><path d="M19.5 6 17 12.5a2.6 2.6 0 0 0 5 0z"/>'
    }
  };
  FB.markOf = (kind, id) => (P[kind] || {})[id] || "";
  FB.mark = (kind, id, cls = "mk-ico") => { const d = FB.markOf(kind, id); return d ? `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${d}</svg>` : ""; };
  /* a picture panel for cards without a hero image: the stories' own pictures, faded, with the item's icon on top */
  FB.markArt = (kind, id, storyIds, extra = "") => {
    const hs = (storyIds || []).map(s => FB.byId[s]).filter(e => e && e.hero && FB.MEDIA[e.hero]).slice(0, 4);
    return `<div class="mk-art">${hs.length ? `<div class="mk-tiles n${hs.length}">${hs.map(e => `<span style="${FB.bg(e.hero, 300)}"></span>`).join("")}</div>` : ""}<span class="mk-badge">${FB.mark(kind, id)}</span>${extra}</div>`;
  };

  /* a washed-out piece of the map, centred on a country's capital, for country cards */
  const CAP = { India: [77.21, 28.61], China: [116.4, 39.9], Russia: [37.62, 55.76], "United Kingdom": [-0.13, 51.51], "United States": [-77.04, 38.9],
    "South Africa": [28.19, -25.75], Ireland: [-6.26, 53.35], France: [2.35, 48.86], Germany: [13.4, 52.52], Japan: [139.69, 35.68], Australia: [149.13, -35.28],
    Italy: [12.5, 41.9], Brazil: [-47.88, -15.79], Mexico: [-99.13, 19.43], Egypt: [31.24, 30.04], Iran: [51.39, 35.69], Spain: [-3.7, 40.42], Vietnam: [105.85, 21.03],
    Argentina: [-58.38, -34.6], "South Korea": [126.98, 37.57], Nigeria: [7.49, 9.06], Chile: [-70.65, -33.45], Philippines: [120.98, 14.6], Indonesia: [106.85, -6.2], Kenya: [36.82, -1.29], Pakistan: [73.05, 33.68], Turkey: [32.85, 39.93], Canada: [-75.7, 45.42] };
  let WF = null;
  FB.mapCrop = (country, W = 360, H = 130, span = 26) => {
    const c = CAP[country]; if (!c || !window.WORLD || !window.d3 || !window.topojson) return "";
    WF = WF || topojson.feature(WORLD, WORLD.objects.countries).features.filter(f => f.id !== "010");
    const proj = d3.geoMercator().center(c).scale(W / (span * Math.PI / 180)).translate([W * 0.74, H / 2]).clipExtent([[-2, -2], [W + 2, H + 2]]);
    const path = d3.geoPath(proj), home = WF.find(f => d3.geoContains(f, c));
    const grat = path(d3.geoGraticule().step([5, 5])());
    const p = proj(c);
    return `<svg class="mk-map" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMaxYMid slice" aria-hidden="true"><rect width="${W}" height="${H}" class="mm-sea"/><path class="mm-grat" d="${grat}"/>${WF.map(f => { const d = path(f); return d ? `<path class="${f === home ? "mm-home" : "mm-land"}" d="${d}"/>` : ""; }).join("")}${p ? `<circle class="mm-cap" cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="4"/>` : ""}</svg>`;
  };
  /* the flags carousel: arrows, thumbnails and a counter that follows swiping */
  const fhGo = (sec, i) => { const t = sec.querySelector(".fh-track"), n = t.children.length; i = Math.max(0, Math.min(n - 1, i)); t.scrollTo({ left: t.children[i].offsetLeft - t.offsetLeft, behavior: "smooth" }); };
  const fhAt = t => Math.round(t.scrollLeft / Math.max(1, t.clientWidth));
  document.addEventListener("click", ev => {
    const b = ev.target.closest(".fh-prev,.fh-next,.fh-thumb"); if (!b) return;
    const sec = b.closest(".fh-sec"), t = sec.querySelector(".fh-track");
    fhGo(sec, b.classList.contains("fh-thumb") ? +b.dataset.i : fhAt(t) + (b.classList.contains("fh-next") ? 1 : -1));
  });
  document.addEventListener("scroll", ev => {
    const t = ev.target; if (!t.classList || !t.classList.contains("fh-track")) return;
    const sec = t.closest(".fh-sec"), i = fhAt(t), n = t.children.length;
    sec.querySelector(".fh-count").textContent = `${i + 1} / ${n}`;
    sec.querySelectorAll(".fh-thumb").forEach((b, k) => b.classList.toggle("on", k === i));
    sec.querySelector(".fh-prev").disabled = i === 0; sec.querySelector(".fh-next").disabled = i === n - 1;
  }, true);
  FB.flagHist = c => {
    const H = window.FLAGHIST || {}, slug = FB.countrySlug ? FB.countrySlug(c).replace(/-/g, "") : "";
    const key = { "united-kingdom": "uk", "united-states": "us" }[FB.countrySlug ? FB.countrySlug(c) : ""] || slug;
    return H[key] || null;
  };
})();
