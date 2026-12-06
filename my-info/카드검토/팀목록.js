(() => {
  'use strict';
  const scriptUrl = document.currentScript?.src;

  // Rows contain a masked wallet, P level, DAI active Power in wei, whether total active Power is positive, and total active Power in wei.
  const groups = [
    { name: '0D57', members: [
      ["0187", null, "0", false, "0"],
      ["01A7", null, "0", false, "0"],
      ["026D", null, "0", false, "0"],
      ["02D3", null, null, true, "2336801749277168195999"],
      ["03FE", null, null, true, "109738319816274556594"],
      ["0524", null, null, true, "467521678219498819734"],
      ["05C5", null, "0", false, "0"],
      ["06E4", null, null, true, "8942314899141357117866"],
      ["0BE4", null, null, true, "48463050591996322057"],
      ["0D97", null, null, true, "2149980111763718517424"],
      ["0DFB", null, null, true, "21366131400452218713627"],
      ["0FFB", null, null, true, "4544795289818884211062"],
      ["1038", null, "0", false, "0"],
      ["131C", null, null, true, "23507283508065153199822"],
      ["1489", null, null, true, "6936991603511463454857"],
      ["14DE", null, null, true, "41859698731038478764999"],
      ["14F8", null, null, true, "58671676765770075333"],
      ["152A", null, "0", false, "0"],
      ["15F7", null, null, true, "4050134085417231104367"],
      ["16A1", null, "0", false, "0"],
      ["176B", null, null, true, "7756485861148073220449"],
      ["17F2", null, "0", false, "0"],
      ["1935", null, null, true, "3231978404910374671316"],
      ["1A29", null, null, true, "24378215649777388150"],
      ["1A81", null, "0", false, "0"],
      ["1ABC", null, "0", false, "0"],
      ["1C26", null, null, true, "1630159978740050475924"],
      ["1C2B", null, null, true, "1130206072278355286008"],
      ["1E45", null, null, true, "1673734372669359666804"],
      ["1E66", null, "0", false, "0"],
      ["1F6F", null, null, true, "493445848568264355511"],
      ["2034", null, null, true, "3541500283511361071174"],
      ["2093", null, null, true, "1218910782488869407538"],
      ["210E", null, null, true, "24435534039653222176237"],
      ["2271", null, "0", false, "0"],
      ["22DC", null, null, true, "4487775043434888294907"],
      ["274F", null, "0", false, "0"],
      ["286D", null, "0", false, "0"],
      ["28C1", null, "0", false, "0"],
      ["2988", null, null, true, "12994329123136268864606"],
      ["2AC0", null, null, true, "235731591857898261385"],
      ["2B72", null, null, true, "2993512758113491495957"],
      ["2CE7", null, "0", false, "0"],
      ["2CF6", null, null, true, "294957770857824323567"],
      ["2E26", null, "0", false, "0"],
      ["2EB0", null, null, true, "29638503901324847178"],
      ["3066", null, null, true, "948918153525035751952"],
      ["315A", null, null, true, "58049354387666068580"],
      ["3209", null, "0", false, "0"],
      ["33A3", null, null, true, "698302949537597818532"],
      ["35D6", null, null, true, "4802777118620275407404"],
      ["36E1", null, null, true, "3136150257479134853052"],
      ["385B", null, null, true, "1625011359521528078239"],
      ["3896", null, "0", false, "0"],
      ["38EF", null, null, true, "2254095376371921956172"],
      ["3BDA", null, null, true, "259626459527286144042"],
      ["3BEB", null, "0", false, "0"],
      ["3C35", null, "0", false, "0"],
      ["3C67", null, "0", false, "0"],
      ["3CD8", null, "0", false, "0"],
      ["3DF8", null, null, true, "1672680483002047939189"],
      ["3E42", null, null, true, "254561223694076120534"],
      ["3E47", null, "0", false, "0"],
      ["3F95", null, null, true, "319980134946643987654"],
      ["402F", null, "0", false, "0"],
      ["4045", null, null, true, "2179657030298415830389"],
      ["4296", null, "0", false, "0"],
      ["42DA", null, "0", false, "0"],
      ["44A2", null, null, true, "21195063626637438160432"],
      ["467A", null, null, true, "2468571510043598275950"],
      ["4717", null, "0", false, "0"],
      ["488B", null, null, true, "265244341405704929060"],
      ["4A46", null, null, true, "2398708510654093746030"],
      ["4C92", null, null, true, "472784389406741389119"],
      ["4D6A", null, null, true, "2331194865025681765728"],
      ["4DFA", null, "0", false, "0"],
      ["5003", null, "0", false, "0"],
      ["508F", null, "0", false, "0"],
      ["51E9", null, "0", false, "0"],
      ["52AC", null, null, true, "5957516639600061501414"],
      ["5423", null, null, true, "214937129043407783812"],
      ["5469", null, "0", false, "0"],
      ["552A", null, null, true, "1780325289995367324451"],
      ["55B7", null, "0", false, "0"],
      ["55F1", null, null, true, "444555067198869807051"],
      ["5736", null, null, true, "2386307589205503408344"],
      ["57FB", null, null, true, "964375395012003436299"],
      ["5878", null, "0", false, "0"],
      ["599E", null, null, true, "11113679484535135014640"],
      ["59C5", null, "0", false, "0"],
      ["5A30", null, "0", false, "0"],
      ["5A5E", null, null, true, "2742840068493150684930"],
      ["5B4F", null, null, true, "232456165692417005083"],
      ["5C61", null, "0", false, "0"],
      ["5D15", null, "0", false, "0"],
      ["5D88", null, null, true, "1193874451877611437744"],
      ["5F46", null, null, true, "1013523860559399891084"],
      ["5F78", null, null, true, "945568778813482778239"],
      ["606D", null, "0", false, "0"],
      ["6077", null, "0", false, "0"],
      ["60F0", null, "0", false, "0"],
      ["62A5", null, null, true, "2227144907491688008386"],
      ["630B", null, null, true, "2696654374491350857947"],
      ["631E", 1, null, true, "23928968751739288640169"],
      ["63263", null, "0", false, "0"],
      ["6438", null, null, true, "2296065616438356164383"],
      ["66A1", null, null, true, "1858411105282865971297"],
      ["67BF", null, null, true, "5308116204902932389145"],
      ["67ED", null, null, true, "339689643483369891308"],
      ["6809", null, null, true, "2908597163325343605340"],
      ["684B", null, "0", false, "0"],
      ["68AD", null, null, true, "2445052869593783938781"],
      ["69FC", null, "0", false, "0"],
      ["6B90", null, "0", false, "0"],
      ["6BA4", null, "0", false, "0"],
      ["6D0B", null, "0", false, "0"],
      ["6E65", null, "0", false, "0"],
      ["6EB5", null, null, true, "2398724044706427911433"],
      ["6F17", null, null, true, "315268044004935823184"],
      ["723D", null, null, true, "17330947194663813932558"],
      ["7400", null, null, true, "2137796419002211435059"],
      ["752D", null, null, true, "17434052320677651871622"],
      ["7799", null, "0", false, "0"],
      ["783C", null, null, true, "2042217659625159468319"],
      ["7930", null, "0", false, "0"],
      ["79BD", null, null, true, "1002362635458674898287"],
      ["7AD5", null, null, true, "210702386282670974710"],
      ["7BD7", null, null, true, "1066807455254829378470"],
      ["7D05", null, "0", false, "0"],
      ["7DBC", null, null, true, "219198398271468466180"],
      ["7E32", null, null, true, "1291453457121232200310"],
      ["8121", null, null, true, "239425195278305419389"],
      ["81F3", null, null, true, "1033849531772652070732"],
      ["83263", null, null, true, "364403580530026417647"],
      ["83D8", null, null, true, "223171826334106219433"],
      ["8415", null, null, true, "383652398225720895623"],
      ["8473", null, null, true, "29743527282834627631124"],
      ["8554", null, null, true, "46752167821949881972"],
      ["85D8", null, null, true, "226787180805020588316"],
      ["8665", null, "0", false, "0"],
      ["8755", null, "0", false, "0"],
      ["87DB", null, "0", false, "0"],
      ["8848", 3, null, true, "116169368865862662757338"],
      ["88D2", null, "0", false, "0"],
      ["89AB", null, "0", false, "0"],
      ["8BDB", null, "0", false, "0"],
      ["8DD2", null, "0", false, "0"],
      ["8DFE", null, null, true, "38619265260319806484545"],
      ["8E54", null, "0", false, "0"],
      ["8E6B", null, "0", false, "0"],
      ["8EEC", null, null, true, "120118971558988809793"],
      ["8FDC", null, null, true, "242798818631999079150"],
      ["910B", null, "0", false, "0"],
      ["910D", null, null, true, "2876781261872725360791"],
      ["92E5", null, "0", false, "0"],
      ["9349", null, null, true, "20900563999181576313320"],
      ["935B", null, "0", false, "0"],
      ["965B", null, null, true, "1045028199959078815666"],
      ["967A", null, "0", false, "0"],
      ["96A3", null, "0", false, "0"],
      ["97CD", null, null, true, "2329665030712621999994"],
      ["97DB", null, "0", false, "0"],
      ["9809", null, null, true, "427724886796381489787"],
      ["9A07", null, "0", false, "0"],
      ["9B1A", null, null, true, "233391410279406648701"],
      ["9B87", null, null, true, "3411859766028410995803"],
      ["9C4F", null, null, true, "213140221236511608679"],
      ["9CAD", null, null, true, "10676935134323407647862"],
      ["9D3E", null, "0", false, "0"],
      ["9E47", null, null, true, "422145861228327371812"],
      ["9EBD", null, null, true, "3702803194663749272144"],
      ["A059", null, "0", false, "0"],
      ["A0C2", null, "0", false, "0"],
      ["A0C3", null, null, true, "427475030228730903720"],
      ["A176", null, "0", false, "0"],
      ["A1E9", null, "0", false, "0"],
      ["A355", null, null, true, "3635515037797201807587"],
      ["A3C6", null, "0", false, "0"],
      ["A49A", null, null, true, "4636131243217859808"],
      ["A534", null, "0", false, "0"],
      ["A635", null, null, true, "2617864688085896787985"],
      ["A6C2", null, "0", false, "0"],
      ["A7AB", null, null, true, "21464371903232112425"],
      ["A7BB", null, "0", false, "0"],
      ["A869", null, "0", false, "0"],
      ["A8A4", null, "0", false, "0"],
      ["A988", null, null, true, "2770100742214256484951"],
      ["A989", null, null, true, "41858494641679170693"],
      ["AB16", null, "0", false, "0"],
      ["AC27", null, "0", false, "0"],
      ["ACBA", null, null, true, "674338878157686701595"],
      ["AD27", null, null, true, "2210516554816749834636"],
      ["AF28", null, null, true, "4870766163747856001208"],
      ["AFB6", null, null, true, "3607774431221157730826"],
      ["B088", null, null, true, "247319259578154684403"],
      ["B150", null, "0", false, "0"],
      ["B18E", null, null, true, "2293683819096137144078"],
      ["B431", null, null, true, "433498371855013054678"],
      ["B484", null, null, true, "2000497802394914131730"],
      ["B560", null, null, true, "2521344261322493779483"],
      ["B776", null, null, true, "5932304114854331801866"],
      ["B7AB", null, null, true, "8975837036358867904428"],
      ["B811", null, null, true, "2350728350806515319981"],
      ["B81F", null, "0", false, "0"],
      ["B84B", null, null, true, "56413996292541109195"],
      ["B8B2", null, null, true, "20900563999181576313320"],
      ["B953", null, null, true, "2961441453887306738301"],
      ["B9B7", null, null, true, "1449761103602462417906"],
      ["B9C3", null, null, true, "11333733072740251644"],
      ["BA49", null, null, true, "2425604411934592397665"],
      ["BA96", null, null, true, "2560781871618329505309"],
      ["BCEF", null, null, true, "12751032407548646052496"],
      ["BDCD", null, null, true, "1907555726397369434438"],
      ["BDD0", null, "0", false, "0"],
      ["BF46", null, null, true, "1212107758928253076211"],
      ["C002", null, null, true, "273536263021938585529"],
      ["C05C", null, null, true, "11766155081567866983129"],
      ["C05E", null, "0", false, "0"],
      ["C079", null, null, true, "274208901130762306782"],
      ["C1BB", null, null, true, "5186104275429239329591"],
      ["C294", null, "0", false, "0"],
      ["C4A9", 1, "17450481961587981509485", true, "17450481961587981509485"],
      ["C548", null, null, true, "1202776503944093315885"],
      ["C5B4", null, null, true, "16646787516953866258147"],
      ["C5EB", null, "0", false, "0"],
      ["C72D", null, null, true, "2324561656924170050838"],
      ["C791", null, null, true, "1013272518431972586812"],
      ["C87D", null, null, true, "5105322124214914428918"],
      ["C89B", null, null, true, "1061872687694535651837"],
      ["CDC0", null, null, true, "2192661448296938556213"],
      ["D0FD", null, null, true, "2931653079800067182116"],
      ["D1EA", 2, "11818592383130355435705", true, "11818592383130355435705"],
      ["D1FB", null, "0", false, "0"],
      ["D252", null, null, true, "9122401468922696851500"],
      ["D28E", null, "0", false, "0"],
      ["D410", null, "0", false, "0"],
      ["D477", null, null, true, "231158773959785837424"],
      ["D548", null, null, true, "2512478199928814551716"],
      ["D559", null, null, true, "168596040050952677304"],
      ["D70E", null, null, true, "2589777545223027036267"],
      ["D740", null, "0", false, "0"],
      ["D7AD", null, null, true, "3164309151908848895829"],
      ["D7CD", null, null, true, "1157351401314258035131"],
      ["D907", null, null, true, "1327506033226247869884"],
      ["D9A7", null, "0", false, "0"],
      ["D9CE", null, null, true, "454496472105254051840"],
      ["D9F2", null, null, true, "2266746614548050329101"],
      ["DA31", null, "0", false, "0"],
      ["DB64", null, null, true, "231158773959785837424"],
      ["DC09", 2, null, true, "24004242021622310970681"],
      ["DCA5", null, null, true, "2897634941870161841432"],
      ["DCFA", null, null, true, "4243251738052815119718"],
      ["DD4E", null, null, true, "4371505937560853094024"],
      ["DE4E", null, null, true, "463613124321785980878"],
      ["DEE9", null, null, true, "4570913821144012575756"],
      ["DF62", null, "0", false, "0"],
      ["DFDB", null, null, true, "341873798729614798084"],
      ["E116", null, null, true, "3274355204804344667544"],
      ["E135", null, null, true, "38834070089214132555282"],
      ["E1D0", null, null, true, "2269493057751783165413"],
      ["E302", null, null, true, "1223529092530700894523"],
      ["E464", null, "0", false, "0"],
      ["E560", null, "0", false, "0"],
      ["E578", null, null, true, "2332646583900255424722"],
      ["E5E1", null, "0", false, "0"],
      ["E5E7", null, null, true, "2176037098292061369040"],
      ["E60D", null, "0", false, "0"],
      ["E663", null, null, true, "3516290377966545687485"],
      ["E696", null, null, true, "3149054661146997841037"],
      ["E7EE", null, null, true, "1172079596063774583790"],
      ["E948", null, null, true, "3298421573284627006187"],
      ["E9C2", null, null, true, "2282007922214058902727"],
      ["E9FD", null, null, true, "15177059361741351575"],
      ["EA6A", null, null, true, "3457691940241760922163"],
      ["EAAA", null, null, true, "280115938340901577675"],
      ["EBB3", null, "0", false, "0"],
      ["EBBB", null, null, true, "2023336280791492691655"],
      ["EC23", null, null, true, "2223194853179589641999"],
      ["EDFF", null, null, true, "5759929879691248387002"],
      ["EF72", null, "0", false, "0"],
      ["EFAD", null, "0", false, "0"],
      ["F040", null, null, true, "2090056399918157631332"],
      ["F0B7", null, null, true, "932430358566209207709"],
      ["F0DC", null, "0", false, "0"],
      ["F0E7", null, "0", false, "0"],
      ["F11B", null, null, true, "1975066758881556050086"],
      ["F1CE", null, "0", false, "0"],
      ["F2CE", null, null, true, "1109005835476454320471"],
      ["F3B9", null, null, true, "2137375151166132481209"],
      ["F435", null, "0", false, "0"],
      ["F493", null, null, true, "4274750302287309037208"],
      ["F55C", null, null, true, "4381522704025934674060"],
      ["F57B", null, null, true, "948985640346639483358"],
      ["F5E4", null, "0", false, "0"],
      ["F5F9", null, null, true, "436937453534848797793"],
      ["F751", null, "0", false, "0"],
      ["F7DF", null, "0", false, "0"],
      ["F9C1", null, "0", false, "0"],
      ["F9E4", null, null, true, "4176151405439652783690"],
      ["F9E9", null, "0", false, "0"],
      ["FA44", null, "0", false, "0"],
      ["FACD", null, "0", false, "0"],
      ["FB7C", null, null, true, "226041214455671057201"],
      ["FC0E", null, "0", false, "0"],
      ["FC7B", null, "0", false, "0"],
      ["FCD9", null, null, true, "3005036660307018443976"],
      ["FE24", null, "0", false, "0"]
    ] },
    { name: '2786', members: [
      ["06C0", null, null, true, "921951964538810513736"],
      ["105B", null, null, true, "7754830772747543926898"],
      ["17A0", null, null, true, "1992487724501864507755"],
      ["2786", 2, null, true, "28929551630252130145334"],
      ["367E", null, "0", false, "0"],
      ["3694", null, null, true, "1094193948811829082116"],
      ["38AF", null, null, true, "377194052355834721441"],
      ["4409", null, null, true, "462498585366126087912"],
      ["5798", null, null, true, "931869852433538966868"],
      ["5F98", null, null, true, "3969348130319716014829"],
      ["784E", null, null, true, "3891275732391536864045"],
      ["8806", null, null, true, "1363649018682499899817"],
      ["8EAE", null, null, true, "29678905781416627640004"],
      ["B0DF", null, null, true, "3815111452794738868877"],
      ["C11D", null, null, true, "4399327247150263923198"],
      ["C839", null, null, true, "5604740393666128710243"],
      ["D0C3", null, null, true, "7417691338387628136024"],
      ["EFCD", null, null, true, "6327723058143594294113"]
    ] },
    { name: '595D', members: [
      ["00B0", null, null, true, "229226250680027127640"],
      ["0AA0", null, null, true, "4670570161401167916805"],
      ["479D", null, null, true, "4437571984274890284181"],
      ["591F", null, null, true, "22221360905069587624158"],
      ["620E", null, null, true, "7209495967594596768635"],
      ["655C", null, null, true, "2485457397494085621010"],
      ["7104", null, null, true, "21586029221420788234088"],
      ["7726", null, null, true, "19159014335058962700026"],
      ["87B7", null, null, true, "19840903982421400966953"],
      ["9353", null, null, true, "3462990259704173163133"],
      ["AF0D", null, null, true, "104797133303032586454638"],
      ["AF67", null, null, true, "7283390853717793500220"],
      ["B4B3", null, null, true, "3256971144787553885419"],
      ["CE26", null, null, true, "12665663851118201290477"],
      ["D4A6", null, null, true, "12320236877075267655217"],
      ["E4A3", null, null, true, "3603838017209483649444"],
      ["E6C4", null, null, true, "4726151645119138419662"]
    ] }
  ];
  const walletCount = groups.reduce((sum, group) => sum + group.members.length, 0);
  // The three direct-team references already verified by the organization preview.
  const teamOrgRefs = {
    '0D57': '51ef03f6ead987cd334edc3159896e784d3e197804a07db0fc2c26a8d3a0ac2f',
    '2786': '72681fd3eaeebb858bc42dc6b59a817f26546bf0a8daadf18297129492c3b571',
    '595D': 'fadc826893bbf4e85c03e656708271171d3bc5d16f1d1e5b95c904f678c7fa1e'
  };
  // Direct referrals of the connected wallet, from 조직도-상세/line-snapshot.js and 팀원-업무시안.html.
  // …2786 is also a registered member; the other two leaders have no registered row and stay out of the totals.
  const teamInfo = {
    '0D57': { color: '#65aa66', leader: '0x76b9421e3187472ee3ed6157d15956597dc40d57' },
    '2786': { color: '#d79849', leader: '0xc782cca55253628d472607f4ed3b4a3063872786' },
    '595D': { color: '#589abc', leader: '0xa1fa537d6ece6e101a93e7f6d89862a85ad4595d' }
  };
  // Only the 13 designated members in the existing organization sample allow full-address actions.
  const disclosedWallets = new Map([
    ["105B", "0x78f3df3cbacc5e4f91c1d1a41b79ea8f22a9105b"],
    ["7726", "0x387c1ebaa109b3efa2749d049dcd1b75defd7726"],
    ["52AC", "0x5b8d90006eae4b206e3c8436a197222a55f752ac"],
    ["2786", "0xc782cca55253628d472607f4ed3b4a3063872786"],
    ["7104", "0x634e36b9d109ce0a86f7469a2b2819e9b7db7104"],
    ["D0C3", "0x632fac11b9ceafcdd96e2057cedd673b65aad0c3"],
    ["C11D", "0x1ed2a60cfe2c3c35eb32b4a9fe150c3a6381c11d"],
    ["784E", "0x9cd5f0424d4cc254bbd336017135413ffe7a784e"],
    ["3694", "0x14bb2a2d537081891097b49445f2eb7d9a193694"],
    ["E4A3", "0x70b1c9a39e2d895420f2ae455ac30d867ec8e4a3"],
    ["5798", "0x99eb72bb0d4c0be3cc2f5b2f7eadb76d4d9e5798"],
    ["4409", "0xadf5f0f70507eea59e7a4edc0d36bdf476a14409"],
    ["E6C4", "0x08f71ac73de6c3373dfcbd28511631523624e6c4"]
  ]);
  const nicknameStorageKey = 'awk.org.names';
  const walletColumns = [
    ['wallet', '지갑', 'ascending'],
    ['level', 'P등급', 'descending'],
    ['allPower', 'Power', 'descending'],
    ['enteredDai', 'DAI 진입', 'descending'],
    ['burnedLgns', 'LGNS 소각', 'descending'],
    ['firstActiveAt', '시작일', 'ascending']
  ];
  const walletNames = new Intl.Collator('ko-KR', { numeric: true });
  const formatPower = new Intl.NumberFormat('ko-KR', { maximumFractionDigits: 2 });

  const css = `
    :host{display:block;min-width:0;--bg:#f2f5f7;--fg:#1e2a23;--sub:#52615a;--border:#d7dfd9;--accent:#47751f;font:15px/1.5 system-ui,-apple-system,'Apple SD Gothic Neo',sans-serif;font-variant-numeric:tabular-nums}
    @media(prefers-color-scheme:dark){:host{--bg:#0e1913;--fg:#f4f8f3;--sub:#a6b5aa;--border:#293a2e;--accent:#a0e45c}}
    *{box-sizing:border-box} article,section.detail{color:var(--fg);background:var(--bg);border:1px solid var(--border);border-radius:4px;padding:15px clamp(11px,4vw,20px)} article{max-width:320px}
    h2,h3,p{margin:0} h2{font-size:15px;font-weight:650} h3{font-size:15px} small,.sub{font-size:12px;color:var(--sub)}
    button,input{font:inherit;color:inherit} button{cursor:pointer} :focus-visible{outline:2px solid var(--accent);outline-offset:2px}
    .team-summary h2{margin:0}
    .team-summary .open{display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;min-height:44px;margin-block:-7px 0;padding:0;border:0;background:none;text-align:left}
    .team-summary .team-count{display:block;font-size:27px;line-height:1.3;letter-spacing:-.035em;white-space:nowrap}
    .team-summary .team-count small{margin-inline-start:5px;font-weight:500}
    :host(.integrated-card) .team-count{font-size:23px}
    @media(max-width:360px){:host(.integrated-card) .team-count{font-size:21px}}
    .body{display:grid;gap:12px}
    .toolbar{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap}
    .actions{display:flex;gap:6px;margin-inline-start:auto}.action{min-height:44px;display:inline-flex;align-items:center;gap:5px;border:1px solid var(--border);border-radius:5px;background:transparent;padding:0 8px;font-size:13px;font-weight:650}
    .action[aria-expanded=true],.action[data-active]{border-color:var(--accent);color:var(--accent)}
    .action svg{width:17px;height:17px;flex:none}
    .settings{border:1px solid var(--border);border-radius:5px;padding:6px 10px 8px;margin:0;min-width:0}
    .settings legend{padding:0 4px;font-size:12px;color:var(--sub)} .settings label{display:flex;align-items:center;gap:8px;font-size:14px}
    .settings input{accent-color:var(--accent);flex:none;margin:0}
    .actions{position:relative}
    .actions .settings{position:absolute;z-index:2;top:calc(100% + 3px);right:0;width:max-content;max-width:calc(100vw - 110px);background:var(--bg);box-shadow:0 6px 16px #0002}
    .settings label{cursor:pointer;padding-block:5px;min-height:44px}
    .settings > small{display:block;width:0;min-width:100%}
    [hidden]{display:none!important}
    .body.team-detail{padding:0;border:0;background:transparent}
    .team-view{display:grid;grid-template-columns:minmax(0,1fr);gap:12px;min-width:0}.team-view>section,.team-detail{min-width:0}.team-detail{grid-template-columns:minmax(0,1fr)}
    .team-overview-summary{display:grid;gap:7px}
    .team-overview-summary h2{font-size:14px}
    .team-overview-metric{display:flex;align-items:baseline;gap:7px}
    .team-overview-metric strong{font-size:clamp(27px,5vw,36px);line-height:1.05;letter-spacing:-.04em}
    .team-overview-bar{display:flex;gap:2px;overflow:hidden;height:5px;border-radius:2px}
    .team-overview-bar span{min-width:0;flex-basis:0;background:var(--team-color);forced-color-adjust:none}
    .team-open .team-arrow{color:var(--sub);font-size:18px;flex:none;line-height:1}
    .team-open:hover .team-arrow{color:var(--accent)}
    .body .team-overview{display:block;position:relative;container:team-overview / inline-size}
    .team-overview thead,.team-overview tbody{display:block}
    .team-overview tr{display:grid;grid-template-columns:minmax(0,128px) 66px 44px repeat(7,minmax(0,1fr));align-items:stretch;border-bottom:1px solid var(--border)}
    .body .team-overview th,.body .team-overview td{display:flex;align-items:center;min-width:0;padding:2px 3px;text-align:start;border:0}
    .team-overview tr>:nth-child(3){grid-column:4}
    .team-overview tbody tr{cursor:pointer}
    .team-overview tbody tr:hover,.team-overview tbody tr:focus-within{background:color-mix(in srgb,var(--accent) 6%,var(--bg))}
    .team-overview thead th{min-height:32px;font-size:12px;font-weight:550;color:var(--sub)}
    .body .team-overview .team-total{justify-content:flex-end;gap:6px;white-space:nowrap}
    .team-overview tbody .team-total{font-weight:700}
    .body .team-overview .team-level{justify-content:center;text-align:center;white-space:nowrap}
    .team-overview .team-level-value{font-variant-numeric:tabular-nums}
    .team-level-value.muted{opacity:.7}
    .team-mobile-label{display:none}
    .team-open{width:100%;min-height:44px;display:flex;gap:6px;align-items:center;text-align:left;border:0;background:transparent;padding:0;font-weight:700}
    .team-open .team-name{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
    .team-open:hover .team-name{text-decoration:underline;text-underline-offset:3px}
    .leader-rank{border:1px solid var(--border);border-radius:3px;padding:0 3px;color:var(--accent);font-size:10px;font-weight:700;line-height:1.45;white-space:nowrap;flex:none}
    @container team-overview (max-width:420px){
      .team-overview thead{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
      .team-overview tr{grid-template-columns:repeat(7,minmax(0,1fr));padding-block:1px 8px}
      .team-overview tbody th{grid-column:1/5}
      .team-overview tbody .team-total{grid-column:5/-1}
      .team-overview tr>:nth-child(3){grid-column:auto}
      .body .team-overview tbody .team-level{grid-row:2;flex-direction:column;gap:3px;padding:1px 0}
      .team-mobile-label{display:inline;color:var(--sub);font-size:11px;font-weight:550}
    }
    .team-swatch{display:inline-block;flex:none;width:9px;height:12px;border:1px solid var(--border);border-radius:2px;background:var(--team-color);forced-color-adjust:none}
    .roster-scroll{position:relative;max-width:100%;overflow-x:auto;padding:2px;scrollbar-width:thin}
    .body .roster-table{min-width:488px;table-layout:fixed;line-height:1.25}
    .body .roster-table th,.body .roster-table td{padding:1px 6px;vertical-align:middle}
    .roster-table thead th:first-child{width:132px}
    .roster-table.roster-ranked-leader thead th:first-child{width:156px}
    .roster-table thead th:nth-child(2){width:47px}
    .roster-table thead th:nth-child(3){width:110px}
    .roster-table thead th:last-child{width:16%}
    .roster-table .wallet-heading{display:flex;align-items:center;gap:4px}
    .roster-table .column-sort,.roster-table .lookup{min-height:44px;background:none;border:0;padding:0;color:inherit}
    .roster-table .column-sort{width:100%;display:inline-flex;justify-content:flex-end;align-items:center;gap:3px;color:var(--sub);font-size:12px;font-weight:650;text-align:right}
    .roster-table .wallet-heading .column-sort{width:auto;justify-content:flex-start;text-align:left}
    .roster-table .column-sort:hover,.roster-table th[aria-sort] .column-sort{color:var(--accent)}
    .roster-table .lookup{display:grid;place-items:center;min-width:44px;color:var(--accent)}
    .roster-table .lookup svg{width:17px;height:17px}
    .roster-table .wallet-row th{text-align:left}
    .body .roster-table .wallet-rank{text-align:start;white-space:nowrap}
    .roster-table thead th:nth-child(2) .column-sort{justify-content:flex-start;text-align:start;white-space:nowrap;gap:1px}
    .roster-table thead th:nth-child(2) .column-sort span{font-size:10px}
    .wallet-trigger{display:flex;align-items:center;gap:4px;min-height:44px;width:100%;min-width:0;padding:0;background:none;border:0;text-align:left;font-weight:650}
    .wallet-trigger:hover .wallet-name,.wallet-trigger[aria-expanded=true] .wallet-name{text-decoration:underline;text-underline-offset:2px}
    .wallet-trigger .wallet-name{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
    .wallet-icon{width:14px;height:14px;flex:none;color:var(--sub)}
    .wallet-leader .wallet-trigger{font-weight:750}
    .leader-mark{display:inline-flex;align-items:center;gap:2px;color:var(--accent);font-size:10px;font-weight:650;white-space:nowrap}
    .leader-mark svg{width:12px;height:12px;flex:none}
    .wallet-outside-row .wallet-trigger{display:grid;grid-template-columns:auto auto minmax(0,1fr) auto;row-gap:1px;align-content:center}
    .wallet-outside-state{grid-column:3/-1;color:var(--sub);font-size:10px;font-weight:500;white-space:nowrap}
    .body .roster-table .wallet-outside-actions{text-align:start}
    .wallet-outside-actions .wallet-org{display:inline-flex;min-height:44px;align-items:center;padding-inline:6px;color:var(--accent);font-size:12px;text-decoration:none}
    .wallet-outside-actions .wallet-org:hover{text-decoration:underline}
    .roster-table .wallet-amount{display:block;line-height:1.15;font-weight:650}
    .roster-table .wallet-power .wallet-amount,.roster-table .wallet-power .wallet-currency{white-space:nowrap}
    .roster-table .wallet-currency{display:block;color:var(--sub);font-size:11px;line-height:1.15}
    .body .roster-table .wallet-action-cell{text-align:left}
    .roster-table .wallet-action-cell .wallet-detail{margin-top:0}
    .roster-table .wallet-date{white-space:nowrap}
    .roster-visually-hidden{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0}
    @media(max-width:690px){
      .roster-table thead th:first-child{width:108px}
      .roster-table.roster-ranked-leader thead th:first-child{width:132px}
      .body .roster-table thead th:nth-child(2){padding-inline:2px}
      .leader-mark .leader-text{display:none}
      .body .roster-table .wallet-power{text-align:start}
      .roster-table thead th:nth-child(3) .column-sort{justify-content:flex-start;text-align:start}
      .body .roster-table th,.body .roster-table td{padding-inline:4px}
      .roster-table .wallet-action-cell .wallet-detail{max-width:calc(100vw - 76px)}
    }
    .wallet-detail{margin-top:7px;padding:9px 8px;background:color-mix(in srgb,var(--accent) 8%,var(--bg))}
    .wallet-detail p{margin:3px 0}
    .wallet-actions,.wallet-edit{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin-block:7px 2px}
    .wallet-actions a{color:var(--accent);text-decoration:none}
    .wallet-actions a:hover{text-decoration:underline}
    .wallet-edit label{display:grid;gap:3px;flex:1 1 135px;font-size:12px}
    .wallet-edit input{width:100%;min-height:44px;border:1px solid var(--border);border-radius:4px;background:var(--bg);padding:4px 6px}
    .wallet-edit button{align-self:end}
    .body table{width:100%;border-collapse:collapse;font-size:13px}.body th,.body td{padding:6px 3px;border-bottom:1px solid var(--border);text-align:right;overflow-wrap:anywhere}.body th:first-child{text-align:left}
    .muted{color:var(--sub)} .fold{margin-top:4px;min-height:44px;padding:4px 0;border:0;background:transparent;font-size:13px;font-weight:650;text-decoration:underline;text-underline-offset:3px}
    .grade-detail{--grade-active:color-mix(in srgb,var(--accent) 12%,var(--bg));--grade-remainder:#81918c;gap:14px}
    .grade-detail .sub{overflow-wrap:anywhere}
    .power-panel{--grade-active:color-mix(in srgb,var(--text-accent,var(--accent)) 12%,transparent);color:var(--text-strong,var(--fg));background:transparent}
    .grade-shares{display:grid;gap:9px}
    .grade-back{justify-self:start}
    .grade-teams{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px}
    .grade-switch{display:grid;justify-items:center;align-content:start;gap:6px;min-width:0;min-height:44px;padding:7px 2px;border:1px solid transparent;border-radius:5px;background:transparent;font-size:clamp(10px,2.8vw,13px);font-weight:650;line-height:1.25}
    .grade-switch:hover,.grade-switch:focus-visible{border-color:var(--accent);background:var(--grade-active)}
    .grade-donut{width:min(92px,100%);aspect-ratio:1;display:grid;place-items:center;border-radius:50%;padding:11%;position:relative;isolation:isolate}
    .grade-donut::before{content:'';position:absolute;inset:0;border-radius:50%;background:var(--grade-ring);mask-image:radial-gradient(circle closest-side,transparent calc(70% - .5px),#000 calc(70% + .5px));z-index:-1}
    .grade-panel{display:grid;gap:8px;min-width:0}
    .grade-switch small{display:block}
    .grade-panel header{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 8px}
    .grade-panel header h3,.grade-panel header p{grid-column:1}
    .grade-org{grid-column:2;grid-row:1/span 2;align-self:center;width:44px;height:44px;display:grid;place-items:center;color:var(--accent);border:1px solid var(--border);border-radius:5px}
    .grade-org:hover{background:var(--grade-active)}.grade-org svg{width:20px;height:20px}
    .body .grade-major,.body .grade-explore table{font-size:12px}
    .grade-swatch{display:inline-block;width:9px;height:9px;margin-right:5px;border:1px solid var(--border);border-radius:50%;background:var(--grade-chip);vertical-align:baseline}
    .grade-explore,.grade-zero-empty{border-top:1px solid var(--border)}
    .grade-explore summary,.grade-zero-empty{min-height:44px;padding:7px 0;font-size:13px;font-weight:650}
    .grade-explore summary{cursor:pointer}
    .grade-explore summary small{display:block;margin-inline-start:15px;font-weight:400}
    .grade-small summary .grade-swatch{--grade-chip:var(--grade-remainder)}
    .grade-zero-empty{display:flex;align-items:center}
    @media(forced-colors:active){.grade-donut{border:1px solid CanvasText}}
  `;

  function el(tag, content, className) {
    const node = document.createElement(tag);
    if (content != null) node.textContent = content;
    if (className) node.className = className;
    return node;
  }

  function wrap(content) {
    const host = el('div', null, 'anubis-preview');
    const shadow = host.attachShadow({ mode: 'open' });
    shadow.append(el('style', css + (content.matches('article') ? window.AnubisCardArrow.css : '')), content);
    return host;
  }

  function mount(card) {
    if (card.id !== 'team') return null;
    const article = el('article', null, 'team-summary');
    const heading = el('h2'), button = el('button', '팀원', 'open card-detail-trigger');
    const count = el('strong', walletCount.toLocaleString('ko-KR'), 'team-count');
    count.append(el('small', '개 지갑'));
    article.setAttribute('aria-label', '팀원');
    button.type = 'button';
    button.setAttribute('aria-haspopup', 'dialog');
    button.setAttribute('aria-label', '팀원 상세 보기');
    button.onclick = () => window.dispatchEvent(new CustomEvent('anubis-card-detail', { detail: 'team' }));
    button.append(window.AnubisCardArrow.icon());
    heading.append(button);
    article.append(heading, count);
    return wrap(article);
  }

  function powerText(raw) {
    if (raw == null) return '미확인';
    const power = Number(raw) / 1e18;
    return power > 0 && power < 0.01 ? '<0.01' : formatPower.format(power);
  }

  function cleanNickname(value) {
    return typeof value === 'string' ? value.replace(/[\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069]/g, '').trim().slice(0, 40) : '';
  }

  function readNicknames() {
    const raw = JSON.parse(localStorage.getItem(nicknameStorageKey) || '{}');
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) throw new Error('Invalid nickname storage');
    return raw;
  }

  function nicknameFor(address) {
    if (!address) return '';
    try {
      const saved = readNicknames();
      return cleanNickname(saved[address] ?? Object.entries(saved).find(([key]) => key.toLowerCase() === address)?.[1]);
    }
    catch { return ''; }
  }

  function teamDisplayName(id) {
    const local = nicknameFor(teamInfo[id].leader);
    const shared = cleanNickname(window.OrgKpiLink?.aliasFor?.('team', teamOrgRefs[id]));
    const name = local || shared || id;
    return name.endsWith('팀') ? name : name + ' 팀';
  }

  function setNickname(address, nickname) {
    const saved = readNicknames();
    for (const key of Object.keys(saved)) {
      if (key.toLowerCase() === address) delete saved[key];
    }
    if (nickname) saved[address] = nickname;
    localStorage.setItem(nicknameStorageKey, JSON.stringify(saved));
    if (cleanNickname(readNicknames()[address]) !== nickname) throw new Error('Nickname write not confirmed');
  }

  async function copyWallet(address, button) {
    try { if (navigator.clipboard?.writeText) return await navigator.clipboard.writeText(address); }
    catch { /* Local files can need the browser's selection clipboard. */ }
    const input = el('textarea');
    input.value = address;
    input.style.cssText = 'position:fixed;inset:0;width:1px;height:1px;opacity:0';
    input.setAttribute('aria-hidden', 'true');
    button.after(input);
    try {
      input.select();
      if (!document.execCommand('copy')) throw new Error('Clipboard unavailable');
    }
    finally { input.remove(); button.focus({ preventScroll: true }); }
  }

  function organizationLink(kind, ref, content, className) {
    const target = new URL('../조직도-상세/index.html', scriptUrl);
    target.hash = new URLSearchParams({ from: 'activity', kind, ref });
    const link = el('a', content, className);
    link.href = target.href;
    link.target = '_blank';
    link.rel = 'noopener';
    return link;
  }

  function walletActions({ suffix, address, orgRef }, updateLabel) {
    const row = el('div', null, 'wallet-detail');
    row.id = `team-wallet-${suffix}`;
    if (!address) {
      row.append(el('p', '전체 주소 미공개 · 복사 및 별명 설정을 사용할 수 없습니다.', 'sub'));
      return row;
    }

    const actions = el('div', null, 'wallet-actions');
    const copy = el('button', '주소 복사', 'action'), edit = el('button', '별명 설정', 'action');
    copy.type = edit.type = 'button';
    const feedback = el('p', '', 'sub');
    feedback.setAttribute('role', 'status');
    copy.onclick = async () => {
      try { await copyWallet(address, copy); feedback.textContent = '전체 주소를 복사했습니다.'; }
      catch { feedback.textContent = '주소를 복사하지 못했습니다. 브라우저의 클립보드 권한을 확인해 주세요.'; }
    };
    const form = el('form', null, 'wallet-edit');
    const label = el('label', '이 브라우저 별명'), field = el('input');
    field.maxLength = 40;
    field.autocomplete = 'off';
    field.placeholder = '비우면 별명 삭제';
    label.append(field);
    const submit = el('button', '저장', 'action');
    submit.type = 'submit';
    form.id = `${row.id}-nickname`;
    form.append(label, submit);
    form.hidden = true;
    edit.setAttribute('aria-controls', form.id);
    edit.setAttribute('aria-expanded', 'false');
    edit.onclick = () => {
      form.hidden = !form.hidden;
      edit.setAttribute('aria-expanded', String(!form.hidden));
      if (!form.hidden) {
        field.value = nicknameFor(address);
        field.focus();
      }
    };
    form.onsubmit = event => {
      event.preventDefault();
      const next = cleanNickname(field.value);
      try {
        setNickname(address, next);
        updateLabel();
        feedback.textContent = next ? '이 브라우저에 별명을 저장했습니다.' : '이 브라우저에서 별명을 지웠습니다.';
        form.hidden = true;
        edit.setAttribute('aria-expanded', 'false');
        edit.focus();
      } catch {
        feedback.textContent = '별명을 저장하지 못했습니다. 브라우저 저장소를 확인해 주세요.';
      }
    };
    actions.append(copy, edit);
    if (scriptUrl && orgRef) {
      actions.append(organizationLink('team', orgRef, '조직도에서 보기 ↗', 'action'));
    } else if (scriptUrl && window.OrgKpiLink && window.crypto?.subtle) {
      window.OrgKpiLink.key(address).then(ref => {
        actions.append(organizationLink('wallet', ref, '조직도에서 보기 ↗', 'action'));
      }).catch(() => {});
    }
    row.append(actions, form, feedback);
    return row;
  }

  function teamSwatch(color) {
    const swatch = el('span', null, 'team-swatch');
    swatch.style.setProperty('--team-color', color);
    swatch.setAttribute('aria-hidden', 'true');
    return swatch;
  }

  function leaderRank(level) {
    const badge = el('span', 'P' + level, 'leader-rank');
    badge.title = '팀장 개인 등급 P' + level;
    return badge;
  }

  function leaderMark() {
    const mark = el('span', null, 'leader-mark');
    mark.innerHTML = '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M3 15h14l1-9-4.5 3.5L10 4 6.5 9.5 2 6l1 9Z"/></svg>';
    mark.append(el('span', '팀장', 'leader-text'));
    mark.setAttribute('aria-hidden', 'true');
    return mark;
  }

  const weiOrNull = value => (typeof value === 'string' && /^\d+$/.test(value) ? value : null);

  const positiveWeiOrNull = value => weiOrNull(value) && BigInt(value) > 0n ? value : null;
  const lgnsToWei = raw => raw == null ? null : String(BigInt(raw) * 1000000000n);
  const seoulDate = new Intl.DateTimeFormat('ko-KR', {
    timeZone: 'Asia/Seoul', year: 'numeric', month: '2-digit', day: '2-digit'
  });
  const dateTimestamp = value => typeof value === 'string' && Number.isFinite(Date.parse(value)) ? Date.parse(value) : null;

  function walletInfo(group, suffix, member) {
    const { leader } = teamInfo[group.name], isLeader = suffix === group.name;
    const evidence = window.AnubisRosterEvidence?.[group.name]?.[suffix];
    const address = isLeader ? leader : disclosedWallets.get(suffix);
    return {
      suffix, isLeader, address,
      orgRef: isLeader ? teamOrgRefs[group.name] : null,
      wallet: nicknameFor(address) || suffix,
      level: member?.[1] ?? null,
      allPower: weiOrNull(member?.[4]) ??
        (isLeader && !member ? weiOrNull(window.AnubisLeaderSnapshot?.[group.name]?.activePowerWei) : null),
      enteredDai: weiOrNull(evidence?.enteredDaiWei),
      enteredDaiMin: positiveWeiOrNull(evidence?.enteredDaiMinWei),
      burnedLgns: lgnsToWei(weiOrNull(evidence?.burnedLgnsRaw)),
      burnedLgnsMin: lgnsToWei(positiveWeiOrNull(evidence?.burnedLgnsMinRaw)),
      firstActiveAt: dateTimestamp(evidence?.firstActiveAt),
      registered: Boolean(member)
    };
  }

  // Nulls stay last in both directions. Native stable sort preserves source order for ties.
  function sortedRows(rows, metric, direction) {
    const sign = direction === 'ascending' ? 1 : -1;
    return [...rows].sort((a, b) => {
      const left = a[metric] ?? a[metric + 'Min'], right = b[metric] ?? b[metric + 'Min'];
      if (left == null || right == null) return Number(left == null) - Number(right == null);
      if (metric === 'wallet') return sign * walletNames.compare(left, right);
      const x = BigInt(left), y = BigInt(right);
      return x > y ? sign : x < y ? -sign : 0;
    });
  }

  function unknownCell(className = '') {
    const cell = el('td', null, (className + ' muted').trim());
    const dash = el('span', '—');
    dash.setAttribute('aria-hidden', 'true');
    cell.append(dash, el('span', '데이터 없음', 'roster-visually-hidden'));
    return cell;
  }

  function currencyCell(raw, unit, lowerBound) {
    if (raw == null && lowerBound == null) return unknownCell();
    let amount = powerText(raw);
    if (raw == null) {
      const cents = BigInt(lowerBound) / 10000000000000000n;
      amount = '≥ ' + (cents / 100n).toLocaleString('ko-KR') + '.' + String(cents % 100n).padStart(2, '0');
    }
    const cell = el('td');
    cell.append(el('span', amount + (unit ? ' ' + unit : ''), 'wallet-amount'));
    return cell;
  }

  // The fixed team leader does not participate in the member sort or duplicate its roster entry.
  function roster(group, leaderMember, onSort) {
    const section = el('section'), total = el('small', null, 'roster-visually-hidden');
    const scroll = el('div', null, 'roster-scroll');
    scroll.tabIndex = 0;
    scroll.setAttribute('role', 'region');
    scroll.setAttribute('aria-label', '팀원 표');
    const table = el('table', null, 'roster-table');
    table.classList.toggle('roster-ranked-leader', leaderMember?.[1] != null);
    table.setAttribute('aria-label', teamDisplayName(group.name) + ' 지갑');
    const header = table.createTHead().insertRow(), body = table.createTBody();
    const more = el('button', null, 'fold'), empty = el('p', '조건에 맞는 팀원 없음', 'sub');
    const headings = new Map();
    more.type = 'button';
    total.setAttribute('role', 'status');
    let opened = null, shown = 0, members = [];
    const { color } = teamInfo[group.name];

    for (const [metric, label] of walletColumns) {
      const th = el('th'), sort = el('button', label, 'column-sort'), arrow = el('span');
      th.scope = 'col';
      sort.type = 'button';
      const definitions = {
        allPower: '개인 활성 Power · 1 Power ≈ 0.4 DAI',
        enteredDai: 'DAI 진입 원금 · ≥는 확인된 최소 투입량',
        burnedLgns: 'LGNS 소각 · ≥는 확인된 최소 투입량',
        firstActiveAt: '첫 Power 활성일 · KST',
        level: 'Day 65 공식 공개 표본'
      };
      sort.title = definitions[metric] || label + ' 정렬';
      arrow.setAttribute('aria-hidden', 'true');
      sort.append(arrow);
      sort.onclick = () => onSort(metric);
      headings.set(metric, { th, arrow });
      if (metric !== 'wallet') th.append(sort);
      else {
        const heading = el('div', null, 'wallet-heading'), lookup = el('button', null, 'lookup');
        lookup.type = 'button';
        lookup.setAttribute('aria-label', '팀원 조회');
        lookup.title = '팀원 조회';
        lookup.innerHTML = '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true" focusable="false"><circle cx="8.5" cy="8.5" r="4.75"/><path d="m12 12 4 4"/></svg>';
        lookup.onclick = () => window.dispatchEvent(new CustomEvent('anubis-card-detail', { detail: 'lookup' }));
        heading.append(sort, lookup);
        th.append(heading);
      }
      header.append(th);
    }

    function collapse() {
      if (!opened) return;
      opened.expansion.remove();
      opened.button.setAttribute('aria-expanded', 'false');
      opened.button.removeAttribute('aria-controls');
      opened = null;
    }

    function walletRow(info) {
      const { suffix, address, isLeader } = info;
      const outside = isLeader && !info.registered;
      const row = el('tr', null, 'wallet-row' + (isLeader ? ' wallet-leader' : '') + (outside ? ' wallet-outside-row' : ''));
      row.dataset.wallet = suffix;
      const identity = el('th'), button = el('button', null, 'wallet-trigger');
      const name = el('span', null, 'wallet-name');
      identity.scope = 'row';
      button.type = 'button';
      button.innerHTML = '<svg class="wallet-icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true" focusable="false"><path d="M3 5.5h13a1 1 0 0 1 1 1V15a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5.5ZM3 5.5l11-2v2m3 4h-4a1 1 0 0 0-1 1v1a1 1 0 0 0 1 1h4"/></svg>';
      if (isLeader) button.prepend(teamSwatch(color));
      button.append(name);
      if (isLeader && info.level != null) button.append(leaderRank(info.level));
      if (isLeader) button.append(leaderMark());
      if (outside) button.append(el('span', '회원 집계 외', 'wallet-outside-state'));

      function updateLabel() {
        const alias = nicknameFor(address);
        name.textContent = alias || '…' + suffix;
        button.setAttribute('aria-label', (isLeader ? '팀장 ' : '') + '지갑 …' + suffix +
          (alias ? ' · ' + alias : '') + (isLeader ? (info.level == null ? ' · P등급 데이터 없음' : ' · 개인 등급 P' + info.level) : '') +
          (outside ? ' · 회원 집계 외' : ''));
      }
      updateLabel();
      button.setAttribute('aria-expanded', 'false');
      button.onclick = () => {
        const wasOpen = opened?.button === button;
        collapse();
        updateLabel();
        if (wasOpen) return;
        const expansion = el('tr', null, 'wallet-action-row'), cell = el('td', null, 'wallet-action-cell');
        const action = walletActions(info, updateLabel);
        cell.colSpan = walletColumns.length;
        cell.append(action);
        expansion.append(cell);
        row.after(expansion);
        scroll.scrollLeft = 0;
        button.setAttribute('aria-controls', action.id);
        button.setAttribute('aria-expanded', 'true');
        opened = { expansion, button };
      };
      identity.append(button);
      const power = currencyCell(info.allPower, '');
      power.classList.add('wallet-power');
      if (info.allPower != null) {
        power.firstElementChild.append(el('span', ' Power', 'roster-visually-hidden'));
        const equivalent = String(BigInt(info.allPower) * 2n / 5n);
        power.append(el('span', '≈ ' + powerText(equivalent) + ' DAI', 'wallet-currency'));
      }
      const rank = info.level == null ? unknownCell('wallet-rank') : el('td', null, 'wallet-rank');
      if (info.level != null) {
        if (isLeader) rank.append(el('span', 'P' + info.level, 'roster-visually-hidden'));
        else rank.textContent = 'P' + info.level;
      }
      row.append(identity, rank, power);
      if (outside) {
        const actions = el('td', null, 'wallet-outside-actions');
        actions.colSpan = 3;
        if (scriptUrl && info.orgRef) {
          const org = organizationLink('team', info.orgRef, '조직도 ↗', 'wallet-org');
          org.setAttribute('aria-label', '팀장 조직도에서 보기 (새 탭)');
          actions.append(org);
        }
        row.append(actions);
      } else {
        row.append(currencyCell(info.enteredDai, 'DAI', info.enteredDaiMin),
          currencyCell(info.burnedLgns, 'LGNS', info.burnedLgnsMin),
          info.firstActiveAt == null ? unknownCell('wallet-date') : el('td', seoulDate.format(info.firstActiveAt), 'wallet-date'));
      }
      return row;
    }

    function addRows(amount) {
      const start = shown, rows = members.slice(start, start + amount).map(walletRow);
      body.append(...rows);
      shown += rows.length;
      const remaining = members.length - shown;
      total.textContent = '팀장 + 팀원 ' + shown + ' / ' + members.length + '개 표시';
      more.hidden = remaining === 0;
      more.textContent = Math.min(10, remaining) + '개 더 보기';
      more.setAttribute('aria-label', teamDisplayName(group.name) + ' ' + more.textContent);
      if (start && rows.length) {
        rows[0].tabIndex = -1;
        rows[0].focus();
      }
    }

    function render(nextMembers, metric, direction) {
      collapse();
      for (const [key, { th, arrow }] of headings) {
        if (key === metric) th.setAttribute('aria-sort', direction);
        else th.removeAttribute('aria-sort');
        arrow.textContent = key === metric ? (direction === 'ascending' ? '↑' : '↓') : '↕';
      }
      members = sortedRows(nextMembers, metric, direction);
      shown = 0;
      empty.hidden = members.length > 0;
      body.replaceChildren(walletRow(walletInfo(group, group.name, leaderMember)));
      addRows(10);
    }

    more.onclick = () => addRows(10);
    scroll.append(table);
    section.append(total, scroll, more, empty);
    return { section, render };
  }

  function settingsControl(id, label, iconPath) {
    const button = el('button', null, 'action');
    const panel = el('fieldset', null, 'settings');
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    const icon = document.createElementNS(svg.namespaceURI, 'path');
    svg.setAttribute('viewBox', '0 0 20 20');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '1.5');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    icon.setAttribute('d', iconPath);
    svg.append(icon);
    button.type = 'button';
    button.setAttribute('aria-controls', id);
    button.append(svg, label);
    panel.id = id;
    panel.append(el('legend', label));

    function toggle(open) {
      button.setAttribute('aria-expanded', String(open));
      panel.hidden = !open;
    }

    toggle(false);
    return { button, panel, toggle };
  }

  const majorShare = 3;
  const gradeColors = ['#65aa66', '#d79849', '#589abc', '#ab7bb9', '#cf776e', '#72a69f', '#a5aa46', '#747dc4', '#b08363', '#b976a0'];
  const exactShare = (value, total) => total ? Number(value * 100000000n / total) / 1000000 : 0;

  function shareText(value, total) {
    const share = exactShare(value, total);
    return value > 0n && share < 0.01 ? '<0.01%' : `${formatPower.format(share)}%`;
  }

  // One decimal, rounded half up. A zero total has no defined share.
  function teamShare(value, total) {
    return total ? `${(Number((value * 1000n + total / 2n) / total) / 10).toFixed(1)}%` : '—';
  }

  function ringFill(parts, total) {
    let cumulative = 0n;
    if (!total) return 'var(--border)';
    const bands = parts.map(({ power, color }) => {
      const start = exactShare(cumulative, total);
      cumulative += power;
      return `${color} ${start}% ${exactShare(cumulative, total)}%`;
    });
    return `conic-gradient(${bands.join(', ')})`;
  }

  function gradeTable(entries, total, name, className) {
    const table = el('table', null, className), heading = table.createTHead().insertRow();
    const body = table.createTBody();
    const more = el('button', null, 'fold');
    more.type = 'button';
    table.setAttribute('aria-label', name);
    for (const label of ['지갑', '활성 Power', '팀 내 지분']) {
      const cell = el('th', label);
      cell.scope = 'col';
      heading.append(cell);
    }

    function addRows() {
      const start = body.rows.length;
      for (const { suffix, power, color } of entries.slice(start, start + 20)) {
        const row = body.insertRow(), wallet = el('th');
        wallet.scope = 'row';
        if (color) {
          const swatch = el('span', null, 'grade-swatch');
          swatch.style.setProperty('--grade-chip', color);
          swatch.setAttribute('aria-hidden', 'true');
          wallet.append(swatch);
        }
        wallet.append(`…${suffix}`);
        row.append(wallet, el('td', powerText(power)), el('td', shareText(power, total)));
      }
      const left = entries.length - body.rows.length;
      more.hidden = left === 0;
      more.textContent = `${Math.min(20, left)}개 더 보기`;
      more.setAttribute('aria-label', `${name} ${more.textContent}`);
      if (start) {
        body.rows[start].tabIndex = -1;
        body.rows[start].focus();
      }
    }

    addRows();
    more.onclick = addRows;
    return [table, more];
  }

  function gradeGroup(group) {
    const entries = group.members.map(([suffix, , , , power]) => ({ suffix, power: BigInt(power) }))
      .sort((a, b) => (a.power === b.power ? 0 : a.power > b.power ? -1 : 1));
    const total = entries.reduce((sum, entry) => sum + entry.power, 0n);
    const positive = entries.filter(entry => entry.power > 0n);
    const zero = entries.slice(positive.length);
    const major = positive.filter(({ power }) => power * 100n >= total * BigInt(majorShare))
      .map((entry, index) => ({ ...entry, color: gradeColors[index] || 'var(--grade-remainder)' }));
    const small = positive.slice(major.length);
    const remainder = small.reduce((sum, entry) => sum + entry.power, 0n);
    const parts = [...major];
    if (remainder) parts.push({ power: remainder, color: 'var(--grade-remainder)' });
    return { id: group.name, name: teamDisplayName(group.name), orgRef: teamOrgRefs[group.name], entries, total, major, small, zero, remainder, parts };
  }

  function powerOverview(onTeamSelect) {
    const distribution = el('section', null, 'body power-panel grade-detail grade-shares');
    distribution.setAttribute('aria-label', '팀별 활성 Power 지분');
    const choices = el('div', null, 'grade-teams');
    choices.setAttribute('role', 'group');
    choices.setAttribute('aria-label', '팀 선택');
    const teams = groups.map(gradeGroup);
    const allTeams = teams.reduce((sum, group) => sum + group.total, 0n);
    for (const group of teams) {
      const button = el('button', null, 'grade-switch');
      const share = teamShare(group.total, allTeams);
      const donut = el('span', share, 'grade-donut'), name = el('span', group.name);
      button.type = 'button';
      button.id = `epoch-team-${group.id}`;
      button.dataset.team = group.id;
      button.setAttribute('aria-label', `${group.name}, 등록 세 팀 활성 Power 중 팀 비중 ${share}, 지갑 내역 보기`);
      donut.setAttribute('aria-hidden', 'true');
      donut.style.setProperty('--grade-ring', ringFill(group.parts, group.total));
      button.append(donut, name);
      button.onclick = () => onTeamSelect?.(group.id);
      choices.append(button);
    }
    choices.title = '가운데 숫자는 세 팀 활성 Power 대비 팀 비중입니다. 팀 안에서 지분 ' +
      majorShare + '% 미만인 지갑은 회색으로 묶습니다.';
    distribution.append(el('h2', '팀 규모 · 활성 Power'), choices);
    return wrap(distribution);
  }

  // Wallets of one team, such as '0D57'. Navigation around the table belongs to the caller.
  function powerWallets(team) {
    const source = groups.find(({ name }) => name === team);
    if (!source) return null;
    const group = gradeGroup(source);
    const panel = el('section', null, 'body power-panel grade-detail grade-panel');
    panel.setAttribute('aria-label', `${group.name} Power 지갑`);
    const header = el('header');
    header.append(el('h3', group.name + ' · ' + powerText(group.total) + ' Power'));
    header.title = '등록 지갑 ' + group.entries.length + '개 · 팀 내 지분 ' + majorShare + '% 이상 개별 표시';
    if (scriptUrl && group.orgRef) {
      const org = organizationLink('team', group.orgRef, null, 'grade-org');
      const label = `${group.name} 조직도에서 보기 (새 탭)`;
      org.setAttribute('aria-label', label);
      org.title = label;
      org.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="9" y="2" width="6" height="5" rx="1"/><path d="M12 7v5m-7 5v-5h14v5"/><rect x="2" y="17" width="6" height="5" rx="1"/><rect x="16" y="17" width="6" height="5" rx="1"/></svg>';
      header.append(org);
    }
    panel.append(header);
    if (group.major.length) panel.append(...gradeTable(group.major, group.total, `${group.name} 주요 지갑`, 'grade-major'));
    if (group.small.length) {
      const small = el('details', null, 'grade-explore grade-small');
      const summary = el('summary'), swatch = el('span', null, 'grade-swatch');
      swatch.setAttribute('aria-hidden', 'true');
      summary.append(swatch, `소액 지갑 ${group.small.length}개`,
        el('small', `${powerText(group.remainder)} Power · ${shareText(group.remainder, group.total)}`));
      small.append(summary, ...gradeTable(group.small, group.total, `${group.name} 소액 지갑`));
      panel.append(small);
    }
    const zeroLabel = `활성 Power 0인 지갑 ${group.zero.length}개`;
    if (group.zero.length) {
      const zero = el('details', null, 'grade-explore grade-zero');
      zero.append(el('summary', zeroLabel), ...gradeTable(group.zero, group.total, `${group.name} 활성 Power 0인 지갑`));
      panel.append(zero);
    } else panel.append(el('p', zeroLabel, 'grade-zero grade-zero-empty'));
    return wrap(panel);
  }

  // Registered wallets only. A leader without a registered row is not counted.
  function stats() {
    return groups.map(({ name, members }) => ({
      name,
      label: teamDisplayName(name),
      total: members.length,
      ranked: members.filter(([, level]) => level >= 1).length,
      unknownRank: members.filter(([, level]) => level == null).length
    }));
  }

  const overviewLevels = [1, 2, 3, 4, 5, 6, 7];

  function rankCounts(members) {
    const counts = new Map();
    for (const [, level] of members) counts.set(level, (counts.get(level) || 0) + 1);
    return counts;
  }

  function rankTimeText(card) {
    return card.formatTime?.('2026-12-01T16:00:00Z') || '12/02 01:00 KST';
  }

  function details(card) {
    if (card.id !== 'team') return null;
    const detail = el('section', null, 'detail body team-detail');
    const host = wrap(detail);
    host.dataset.teamView = 'overview';
    const overview = el('div', null, 'team-view'), teamList = el('table', null, 'team-overview');
    const summary = el('header', null, 'team-overview-summary');
    const metric = el('p', null, 'team-overview-metric'), bar = el('div', null, 'team-overview-bar');
    metric.append(el('strong', String(walletCount)), el('small', '등록 지갑'));
    bar.setAttribute('aria-hidden', 'true');
    for (const group of groups) {
      const segment = el('span');
      segment.style.flexGrow = String(group.members.length);
      segment.style.setProperty('--team-color', teamInfo[group.name].color);
      bar.append(segment);
    }
    summary.append(el('h2', '개요'), metric, bar);
    overview.append(summary);
    teamList.setAttribute('role', 'table');
    teamList.setAttribute('aria-label', '팀 개요');
    const thead = teamList.createTHead(), body = teamList.createTBody(), heading = thead.insertRow();
    thead.setAttribute('role', 'rowgroup');
    body.setAttribute('role', 'rowgroup');
    heading.setAttribute('role', 'row');
    const labels = [
      ['팀', ''], ['등록 지갑', 'team-total'],
      ...overviewLevels.map(level => ['P' + level, 'team-level'])
    ];
    for (const [label, className] of labels) {
      const th = el('th', label, className);
      th.scope = 'col';
      th.setAttribute('role', 'columnheader');
      heading.append(th);
    }

    function showTeam(group, opener, updateLabel) {
      const view = el('div', null, 'team-view');
      const back = el('button', '‹ 개요로 돌아가기', 'fold grade-back');
      back.type = 'button';
      back.onclick = () => {
        updateLabel();
        host.dataset.teamView = 'overview';
        detail.replaceChildren(overview);
        opener.focus();
      };
      view.append(back, ...memberList(group));
      host.dataset.teamView = 'roster';
      detail.replaceChildren(view);
      back.focus();
    }

    for (const group of groups) {
      const row = body.insertRow(), identity = el('th');
      const button = el('button', null, 'team-open'), name = el('span', null, 'team-name');
      const leaderLevel = group.members.find(([suffix]) => suffix === group.name)?.[1];
      const counts = rankCounts(group.members);
      row.setAttribute('role', 'row');
      button.type = 'button';
      const updateLabel = () => {
        name.textContent = teamDisplayName(group.name);
        button.setAttribute('aria-label', name.textContent +
          (leaderLevel == null ? ' · 팀장 P등급 데이터 없음' : ' · 팀장 개인 등급 P' + leaderLevel));
      };
      const arrow = el('span', '›', 'team-arrow');
      arrow.setAttribute('aria-hidden', 'true');
      button.append(teamSwatch(teamInfo[group.name].color), name);
      if (leaderLevel != null) button.append(leaderRank(leaderLevel));
      button.append(arrow);
      updateLabel();
      button.onclick = event => { event.stopPropagation(); showTeam(group, button, updateLabel); };
      row.onclick = () => showTeam(group, button, updateLabel);
      identity.scope = 'row';
      identity.setAttribute('role', 'rowheader');
      identity.append(button);
      const total = el('td', null, 'team-total');
      const mobileLabel = el('span', '등록 지갑', 'team-mobile-label');
      mobileLabel.setAttribute('aria-hidden', 'true');
      total.append(mobileLabel, el('span', group.members.length + '개'));
      total.title = 'P등급 미확인 ' + (counts.get(null) || 0) + '개';
      total.setAttribute('role', 'cell');
      total.setAttribute('aria-label', '등록 지갑 ' + group.members.length + '개 · ' + total.title);
      row.append(identity, total);
      for (const level of overviewLevels) {
        const cell = el('td', null, 'team-level'), count = counts.get(level);
        const index = el('span', 'P' + level, 'team-mobile-label');
        index.setAttribute('aria-hidden', 'true');
        cell.append(index, el('span', count ? count + '명' : '—', 'team-level-value' + (count ? '' : ' muted')));
        cell.setAttribute('role', 'cell');
        cell.setAttribute('aria-label', count ? count + '명' : '확인된 지갑 없음');
        row.append(cell);
      }
    }
    const unknownRank = stats().reduce((sum, team) => sum + team.unknownRank, 0);
    teamList.title = '등급 확인 ' + (walletCount - unknownRank) + ' · 미확인 ' + unknownRank + ' · 평가 ' + rankTimeText(card);
    overview.append(teamList);
    detail.append(overview);
    return host;
  }

  function memberList(group) {
    const leaderMember = group.members.find(([suffix]) => suffix === group.name);
    const teamMembers = group.members.filter(member => member !== leaderMember);
    const toolbar = el('div', null, 'toolbar'), actions = el('div', null, 'actions');
    const result = el('small');
    result.setAttribute('role', 'status');
    const filter = settingsControl('team-filter', '필터', 'M3 4h14l-5.5 6v5l-3 1.5V10L3 4Z');
    const directions = Object.fromEntries(walletColumns.map(([key, , order]) => [key, order]));
    let metric = walletColumns[0][0];
    const list = roster(group, leaderMember, selected => {
      if (metric === selected) {
        directions[metric] = directions[metric] === 'ascending' ? 'descending' : 'ascending';
      } else metric = selected;
      draw();
    });

    // Only a confirmed level 0 is P0. The leader remains visible when a filter is applied.
    const filters = [
      { name: 'inactive', text: '비활성 지갑', initial: false, matches: ([, , , active]) => active === false },
      { name: 'p0', text: 'P0', initial: true, matches: ([, level]) => level === 0 }
    ];
    for (const item of filters) {
      const label = el('label');
      item.input = el('input');
      item.input.type = 'checkbox';
      item.input.name = item.name;
      item.input.checked = item.initial;
      const count = teamMembers.filter(item.matches).length;
      label.append(item.input, item.text, el('small', count ? count + '개' : '해당 없음'));
      filter.panel.append(label);
    }
    filter.panel.append(el('small', '팀장은 항상 표시합니다. 비활성은 전체 활성 Power 0 기준입니다.'));
    filter.button.onclick = () => filter.toggle(filter.panel.hidden);
    actions.onkeydown = event => {
      if (event.key !== 'Escape' || filter.panel.hidden) return;
      event.preventDefault();
      event.stopPropagation();
      filter.toggle(false);
      filter.button.focus();
    };
    actions.addEventListener('focusout', ({ relatedTarget }) => {
      if (relatedTarget && !actions.contains(relatedTarget)) filter.toggle(false);
    });
    actions.append(filter.button, filter.panel);
    toolbar.append(result, actions);

    function draw() {
      const rows = teamMembers.filter(member => filters.every(({ input, matches }) => input.checked || !matches(member)));
      const shown = rows.length + (leaderMember ? 1 : 0), total = group.members.length;
      result.textContent = teamDisplayName(group.name) + ' · ' +
        (shown < total ? '등록 ' + total + '개 중 ' + shown + '개' : '등록 ' + total + '개');
      filter.button.toggleAttribute('data-active', filters.some(({ input, initial }) => input.checked !== initial));
      list.render(rows.map(member => walletInfo(group, member[0], member)), metric, directions[metric]);
    }

    filter.panel.onchange = draw;
    draw();
    return [toolbar, list.section];
  }

  window.AnubisTeam = { mount, details, powerOverview, powerWallets, stats };
})();
