/* Hoofbeats prompt bank.
   One block per prompt. First line: "topic | prompt". Then five lines, commonest to rarest,
   worth 20, 40, 60, 80 and 100 points. Only one or two answers go on the 100 line, and each
   line above it holds at least as many as the one below. Answers are split by ";" and alternative names by "=".
   The first name is the one shown, so write it with its capitals. A last line starting with "?" lists
   words too vague to accept. aliases.js holds names shared across prompts, such as brands.
   Prompts under the topics in PHARMACY (engine.js) are Pharmacy; the rest are Medicine.
   Spelling variants (ae/e, oe/e), plurals and small typos are handled in engine.js. */
const BANK = `
Anatomy | Name a carpal bone
scaphoid; lunate; hamate
capitate=os magnum; trapezium=greater multangular
trapezoid=lesser multangular
pisiform
triquetrum=triquetral=cuneiform

Anatomy | Name a tarsal bone
calcaneus=heel bone=os calcis=calcaneum; talus=astragalus; medial cuneiform=first cuneiform
intermediate cuneiform=middle cuneiform=second cuneiform
lateral cuneiform=third cuneiform
navicular
cuboid
? cuneiform

Anatomy | Name a rotator cuff muscle
supraspinatus
infraspinatus
subscapularis
-
teres minor

Anatomy | Name a bone of the skull or face
mandible=jaw=jawbone=lower jaw; frontal; maxilla=maxillary=upper jaw; temporal; occipital
nasal; parietal; zygomatic=zygoma=cheekbone=malar
lacrimal; sphenoid
ethmoid; palatine
vomer; inferior nasal concha=inferior turbinate=inferior concha=turbinate

Anatomy | Name a muscle of the thigh
biceps femoris=short head of biceps femoris=long head of biceps femoris; rectus femoris; sartorius; vastus lateralis; vastus medialis=vmo=vastus medialis oblique; adductor magnus; gracilis
semitendinosus; semimembranosus; tensor fasciae latae=tfl; adductor brevis
adductor longus; vastus intermedius; iliopsoas
pectineus; obturator externus
articularis genus=articularis genu; adductor minimus
? quadriceps; quads; hamstrings; hamstring; adductor; adductors; vastus

Anatomy | Name a muscle that moves the eye
superior rectus; lateral rectus
inferior rectus
medial rectus
superior oblique
inferior oblique

Anatomy | Name a branch of the external carotid artery
facial; superficial temporal; maxillary
superior thyroid; lingual
occipital
posterior auricular
ascending pharyngeal

Anatomy | Name a direct branch of the abdominal aorta
renal; coeliac trunk=coeliac axis=coeliac; common iliac; superior mesenteric=sma; inferior mesenteric=ima
gonadal=testicular=ovarian; lumbar
inferior phrenic
median sacral=middle sacral
middle suprarenal=middle adrenal=adrenal=suprarenal
? iliac; mesenteric; phrenic

Anatomy | Name a nerve of the arm or hand arising from the brachial plexus
median; radial; ulnar; axillary; musculocutaneous; long thoracic=long thoracic nerve of bell=nerve to serratus anterior
suprascapular; lateral pectoral; medial pectoral; dorsal scapular
thoracodorsal=nerve to latissimus dorsi; lower subscapular
medial cutaneous nerve of the arm=medial brachial cutaneous=medial cutaneous nerve of arm; medial cutaneous nerve of the forearm=medial antebrachial cutaneous=medial cutaneous nerve of forearm
nerve to subclavius=subclavian; upper subscapular
? subscapular; pectoral

Anatomy | Name a retroperitoneal organ or vessel
kidney=left kidney=right kidney; aorta=abdominal aorta; pancreas=head of pancreas=tail of pancreas; inferior vena cava=ivc=vena cava; ureter; duodenum=second part of duodenum; adrenal gland=suprarenal gland
renal vein; descending colon; renal artery
ascending colon; rectum
oesophagus
cisterna chyli

Anatomy | Name a ligament of the knee
anterior cruciate=acl; posterior cruciate=pcl; lateral collateral=lcl=fibular collateral; medial collateral=mcl=tibial collateral; patellar=patellar tendon=ligamentum patellae; anterolateral=all
coronary; transverse; medial patellofemoral=mpfl
oblique popliteal; arcuate popliteal=arcuate
popliteofibular; meniscofemoral
ligament of Humphrey=humphrey=anterior meniscofemoral; ligament of Wrisberg=wrisberg=posterior meniscofemoral
? cruciate; collateral

Anatomy | Name a paranasal sinus
maxillary=maxillary antrum
frontal
ethmoid=ethmoidal
-
sphenoid=sphenoidal

Anatomy | Name a cartilage of the larynx
thyroid; cricoid; epiglottis=epiglottic
arytenoid
cuneiform
corniculate
triticeal

Neuro | Name a cranial nerve
optic=cn2=cn ii=2=ii=second=cranial nerve 2; facial=cn7=cn vii=7=vii=seventh=cranial nerve 7; vagus=cn10=cn x=10=x=tenth=cranial nerve 10; olfactory=cn1=cn i=1=i=first=cranial nerve 1; oculomotor=cn3=cn iii=3=iii=third=cranial nerve 3; trigeminal=cn5=cn v=5=v=fifth=cranial nerve 5
hypoglossal=cn12=cn xii=12=xii=twelfth=cranial nerve 12; vestibulocochlear=acoustic=auditory=cn8=cn viii=8=viii=eighth=cranial nerve 8=statoacoustic; accessory=spinal accessory=cn11=cn xi=11=xi=eleventh=cranial nerve 11
trochlear=cn4=cn iv=4=iv=fourth=cranial nerve 4; glossopharyngeal=cn9=cn ix=9=ix=ninth=cranial nerve 9
abducens=abducent=cn6=cn vi=6=vi=sixth=cranial nerve 6
terminal=nerve zero=cn0=0

Neuro | Name a cause of dementia
Alzheimer's; stroke; Lewy body=dementia with lewy bodies=lewy bodies=lbd=dlb; vascular=vascular dementia=multi infarct; down syndrome; alcohol=alcohol related brain damage=alcoholic=wernicke korsakoff; multiple sclerosis=ms; frontotemporal=frontotemporal dementia=picks=ftd=frontotemporal lobar degeneration; Huntington's; subdural haematoma=chronic subdural; Parkinson's; hypothyroidism; mixed; brain tumour; chronic traumatic encephalopathy=cte=dementia pugilistica=traumatic brain injury=head injury; HIV=hiv dementia; multiple system atrophy
Creutzfeldt-Jakob=cjd=prion disease=prion; normal pressure hydrocephalus=nph; primary progressive aphasia; semantic; niacin deficiency=pellagra; posterior cortical atrophy; vitamin B12 deficiency=b12 deficiency; limbic encephalitis; hydrocephalus; vasculitis; cerebral amyloid angiopathy; korsakoff=korsakoffs
neurosarcoidosis; LATE=limbic predominant age related tdp 43 encephalopathy=late; Wilson's; heavy metal poisoning=lead poisoning; Niemann Pick; motor neurone disease; fatal familial insomnia; progressive supranuclear palsy=psp; neurosyphilis=syphilis
Whipple's; Fabry's; corticobasal degeneration=corticobasal; leucodystrophy=metachromatic leukodystrophy; CADASIL
argyrophilic grain disease; Gerstmann Straussler Scheinker

Neuro | Name a nucleus or part of the basal ganglia
caudate=caudate nucleus; putamen; substantia nigra=pars compacta=pars reticulata; globus pallidus=pallidum=globus pallidus interna=globus pallidus externa=gpi=gpe
striatum=corpus striatum; subthalamic nucleus=stn=subthalamic
lentiform nucleus=lenticular nucleus=lentiform=lenticular
nucleus accumbens=accumbens
ventral pallidum

Neuro | Name an artery of the circle of Willis or feeding it
middle cerebral=mca; internal carotid=ica; anterior cerebral=aca
posterior cerebral=pca; basilar
anterior communicating=acom=acomm
posterior communicating=pcom=pcomm
vertebral
? cerebral; communicating

Brain and pain medicines | Name an anti-seizure medicine
sodium valproate=valproate=valproic acid=epilim=depakote=divalproex; carbamazepine=tegretol; levetiracetam=keppra; lorazepam=benzodiazepine=benzodiazepines; diazepam; midazolam; phenytoin; lamotrigine; gabapentin; clonazepam; phenobarbital=phenobarbitone; topiramate; pregabalin; clobazam; magnesium sulfate=magnesium; nitrazepam; oxcarbazepine; primidone; vigabatrin; ethosuximide; lacosamide
brivaracetam; zonisamide; ACTH=tetracosactide; cannabidiol; thiopental; piracetam; everolimus; acetazolamide; fenfluramine; stiripentol; eslicarbazepine; cenobamate; rufinamide; perampanel
phensuximide; trimethadione; paramethadione; fosphenytoin; mephenytoin; ethotoin; methylphenobarbital; retigabine=ezogabine; felbamate; tiagabine
carisbamate; phenacemide; sultiame=sulthiame; progabide; valpromide; mesuximide=methsuximide
barbexaclone; ganaxolone

Neuro | Name a neurotransmitter
serotonin=5ht=5 hydroxytryptamine; dopamine; adrenaline=epinephrine; acetylcholine=ach; GABA=gamma aminobutyric acid; noradrenaline=norepinephrine; glutamate=glutamic acid; histamine; glycine; substance P; ATP; nitric oxide; aspartate=aspartic acid; endorphin=beta endorphin; oxytocin; adenosine
vasopressin; somatostatin; enkephalin; D serine; carbon monoxide; vasoactive intestinal peptide=vip; neuropeptide y; 2 arachidonoylglycerol; melatonin; thyrotropin releasing hormone; calcitonin gene related peptide=cgrp
taurine; cholecystokinin=cck; orexin=hypocretin; tyramine; anandamide; galanin; dynorphin
octopamine; kisspeptin; neurotensin; endomorphin
agmatine; nociceptin

Neuro | Name a primary headache or facial pain disorder
migraine; tension=tension headache=tension type headache; cluster=cluster headache; trigeminal neuralgia=tic douloureux=tn; primary sexual headache=coital headache=sexual headache=sex headache=orgasmic headache=primary headache associated with sexual activity; primary stabbing headache=ice pick headache=stabbing headache=stabbing; exertional=exercise headache=primary exercise headache=exertional headache; new daily persistent headache=ndph
persistent idiopathic facial pain=atypical facial pain; occipital neuralgia; hemicrania continua; paroxysmal hemicrania; cold stimulus headache=ice cream headache=brain freeze
primary cough headache=cough headache=cough; primary thunderclap headache=thunderclap; hypnic headache=hypnic
glossopharyngeal neuralgia; SUNCT
nummular headache=nummular; SUNA

Neuro | Name a cell type found in the nervous system
neuron=neurone; astrocyte; microglia; Schwann; oligodendrocyte; rod=rods; motor neurone=motor neuron; cone; pyramidal; Purkinje; ependymal; interneurone=interneuron; satellite glial=satellite; bipolar
ganglion; Renshaw; granule; pericyte; basket; unipolar brush; chandelier; spindle neuron=von Economo neuron; radial glia
Muller glia; mossy; Golgi; choroid plexus epithelial; Betz; Bergmann glia
stellate; Cajal Retzius; amacrine; Martinotti
Lugaro; tanycyte
? glia; glial; sensory neuron; stem cell

Neuro | Name a type of aphasia
Broca's=expressive=broca=motor=non fluent; Wernicke's=receptive=wernicke=sensory=fluent; global; conduction; anomic=nominal=amnesic=amnestic; primary progressive=logopenic; semantic
jargon; transcortical motor; subcortical
thalamic; transcortical sensory
agrammatic
mixed transcortical=mixed
? transcortical

Heart and blood medicines | Name a beta blocker
propranolol; atenolol; bisoprolol; metoprolol; carvedilol; labetalol; timolol; sotalol; nebivolol; nadolol; betaxolol; acebutolol; pindolol; esmolol; carteolol; landiolol; oxprenolol; celiprolol
epanolol; bevantolol; practolol; carazolol; cloranolol; bupranolol; mepindolol; alprenolol; bucindolol; metipranolol; penbutolol; levobunolol
butofilolol; toliprolol; indenolol; bufuralol; levobetaxolol; nipradilol; arotinolol; befunolol; talinolol
amosulalol; nifenalol; bornaprolol; adaprolol; cetamolol
bopindolol; tertatolol

Heart and blood medicines | Name an ACE inhibitor
ramipril; enalapril; lisinopril; captopril; perindopril; benazepril
trandolapril; fosinopril; quinapril; imidapril
zofenopril; cilazapril; moexipril
delapril; enalaprilat
temocapril; spirapril

Heart and blood medicines | Name an angiotensin receptor blocker
losartan; valsartan=entresto=sacubitril valsartan; candesartan; irbesartan
telmisartan; olmesartan; eprosartan
fimasartan; azilsartan
sparsentan; tasosartan
saprisartan; elisartan

Brain and pain medicines | Name an NSAID
aspirin; ibuprofen; naproxen; diclofenac; mefenamic acid; indometacin=indomethacin; celecoxib; ketorolac; meloxicam; mesalazine; ketoprofen; piroxicam; parecoxib; etoricoxib; salicylic acid; niflumic acid; meclofenamic acid=meclofenamate; flufenamic acid; tolfenamic acid; tiaprofenic acid; phenylbutazone; sulindac; flurbiprofen
carprofen; etodolac; diflunisal; bufexamac; proglumetacin; acemetacin; oxyphenbutazone; salsalate; rofecoxib; fenoprofen; aceclofenac; oxaprozin; tolmetin; dexketoprofen; tenoxicam; nabumetone
lumiracoxib; valdecoxib; loxoprofen; naproxcinod; dexibuprofen; indoprofen; pirprofen; suprofen; benoxaprofen; fenbufen; lornoxicam; droxicam
metamizole=dipyrone; felbinac; nepafenac; bromfenac; nimesulide; benzydamine; azapropazone
zomepirac; alclofenac

Brain and pain medicines | Name an opioid
heroin=diamorphine; morphine; codeine=co codamol; methadone; fentanyl; oxycodone=percocet=targinact; tramadol; hydrocodone; buprenorphine; hydromorphone; tapentadol; pethidine=meperidine; loperamide; oxymorphone; sufentanil; remifentanil; dihydrocodeine; alfentanil; opium; opium tincture=laudanum; kratom=mitragynine; naloxone
naltrexone; carfentanil; butorphanol; dextropropoxyphene=propoxyphene; nalbuphine; etorphine; pentazocine; tianeptine; diphenoxylate=lomotil; dextromoramide; papaveretum; nicomorphine; oliceridine; levorphanol; dipipanone; meptazinol
dihydroetorphine; methylnaltrexone; nitazene; desomorphine; pholcodine; levomethadone; eluxadoline; dezocine; tilidine; phenazocine; piritramide
acetyldihydrocodeine; ethylmorphine; phenoperidine; lofentanil; nalmefene; alphaprodine; anileridine
ketobemidone; bezitramide

Brain and pain medicines | Name an SSRI
fluoxetine=prozac; sertraline=zoloft; citalopram; paroxetine
escitalopram; fluvoxamine
dapoxetine; zimelidine
etoperidone; femoxetine
indalpine; alaproclate

Brain and pain medicines | Name an antipsychotic
haloperidol; clozapine; olanzapine; risperidone; quetiapine; aripiprazole; chlorpromazine; prochlorperazine; paliperidone; amisulpride; ziprasidone; fluphenazine; sulpiride; flupentixol=flupenthixol; zuclopenthixol; lurasidone; thioridazine; acepromazine; pimozide; loxapine; perphenazine; droperidol; pimavanserin; iloperidone; asenapine; brexpiprazole; cariprazine
bromperidol; pipamperone; moperone; melperone; trifluperidol; pipotiazine; mesoridazine; periciazine=pericyazine; perazine; thioproperazine; thiopropazate; dixyrazine; cyamemazine; triflupromazine; promazine; thiothixene=tiotixene; benperidol; sertindole; levomepromazine=methotrimeprazine; trifluoperazine
blonanserin; zotepine; mosapramine; levosulpiride; remoxipride; tiapride; sultopride; clotiapine; penfluridol; fluspirilene; chlorprothixene; clopenthixol; molindone; oxypertine
timiperone; fluanisone; acetophenazine; prothipendyl; butaperazine; sulforidazine; carpipramine; nemonapride; perospirone
lumateperone; xanomeline-trospium=xanomeline

Heart and blood medicines | Name a diuretic
furosemide=frusemide=lasix=loop diuretic; spironolactone; loop; thiazide=thiazide diuretic; hydrochlorothiazide; bumetanide; bendroflumethiazide=bendrofluazide; potassium sparing; osmotic; mineralocorticoid receptor antagonist; mannitol; carbonic anhydrase inhibitor; amiloride; indapamide; eplerenone; dapagliflozin=empagliflozin=sglt2 inhibitor; acetazolamide; triamterene; chlortalidone=chlorthalidone; torasemide=torsemide; metolazone
alcohol; caffeine; urea; glycerol=glycerin; tienilic acid; etacrynic acid=ethacrynic acid; theobromine; potassium canrenoate; isosorbide; hydroflumethiazide; methazolamide; canrenone; finerenone; chlorothiazide; xipamide
conivaptan; tolvaptan; piretanide; mersalyl; mefruside; clopamide; cyclothiazide; methyclothiazide; cyclopenthiazide; trichlormethiazide; polythiazide
fenquizone; meticrane; altizide; metipamide; tripamide; azosemide
quinethazone; mebutizide

Heart and blood medicines | Name a statin
atorvastatin=lipitor; simvastatin; rosuvastatin=crestor; pravastatin
fluvastatin; lovastatin
pitavastatin
cerivastatin
mevastatin=compactin

Hormone, gut and lung medicines | Name a medicine that lowers blood glucose
insulin=insulin detemir=detemir=levemir=insulin glulisine=glulisine=isophane=soluble insulin=actrapid insulin=insulin human=long acting insulin=rapid acting insulin=insulin glargine=insulin aspart=insulin lispro=insulin degludec=lantus=novorapid=humalog=actrapid=glargine=aspart; metformin; sulfonylurea=sulphonylurea; empagliflozin; dapagliflozin; semaglutide=ozempic; gliclazide; DPP-4 inhibitor; GLP1 agonist=glp 1 agonist=glp1; SGLT2 inhibitor; liraglutide; glibenclamide=glyburide; pioglitazone; sitagliptin; canagliflozin; tirzepatide=mounjaro; acarbose; glipizide; glimepiride; exenatide; tolbutamide; ertugliflozin; saxagliptin; dulaglutide; linagliptin; guar gum; insulin icodec; bromocriptine; rosiglitazone; lixisenatide; repaglinide
enavogliflozin; luseogliflozin; ipragliflozin; albiglutide; teneligliptin; evogliptin; gemigliptin; lobeglitazone; troglitazone; glymidine; acetohexamide; gliquidone; tolazamide; phenformin; bexagliflozin; sotagliflozin; chlorpropamide; miglitol; pramlintide; vildagliptin; alogliptin; nateglinide
velagliflozin; anagliptin; omarigliptin; tofogliflozin; carfloglitazar; benfluorex; beinaglutide; glisoxepide; metahexamide; carbutamide; trelagliptin; voglibose; colesevelam; dorzagliatin; imeglimin; mitiglinide
retatrutide; orforglipron; ecnoglutide; taspoglutide; cofrogliptin; henagliflozin; janagliflozin; gosogliptin; retagliptin; remogliflozin
glibornuride; buformin

Heart and blood medicines | Name an anticoagulant
warfarin=vitamin k antagonist; heparin=unfractionated heparin; low molecular weight heparin=lmwh; DOAC=noac=direct oral anticoagulant; enoxaparin=clexane; rivaroxaban; apixaban; dabigatran; edoxaban; dalteparin; citrate=sodium citrate; bivalirudin; argatroban; tinzaparin; fondaparinux; antithrombin; ethyl biscoumacetate; brodifacoum
melagatran; sulodexide; reviparin; dicoumarol=dicumarol; phenprocoumon; bemiparin; betrixaban; lepirudin; desirudin; nadroparin; danaparoid; phenindione; acenocoumarol
darexaban; otamixaban; nafamostat; ardeparin; antistasin; certoparin; hirudin; defibrotide; ximelagatran
tioclomarol; anisindione; abelacimab; asundexian; milvexian
fluindione; parnaparin

Safety and practice | Name an antidote or reversal agent
n acetylcysteine=acetylcysteine=nac=parvolex; naloxone; vitamin K=phytomenadione=vit k; calcium gluconate=calcium=calcium chloride; atropine; flumazenil; activated charcoal=charcoal; glucose=dextrose; methylene blue=methylthioninium chloride; adrenaline=epinephrine; ethanol; glucagon; protamine=protamine sulfate; antivenom=antivenin=crofab; sugammadex; fresh frozen plasma=ffp; sodium bicarbonate=bicarb=sodium bicarb; lipid emulsion=intralipid; tranexamic acid; prothrombin complex concentrate=beriplex=octaplex=pcc; digoxin immune fab=digibind=digifab=digoxin antibody=digoxin specific antibody; folinic acid=leucovorin=folate; physostigmine; andexanet alfa=andexanet; pralidoxime; desferrioxamine=deferoxamine; neostigmine
fomepizole; hydroxocobalamin; idarucizumab; vitamin C; vitamin e; oxygen; Prussian blue; insulin=high dose insulin=insulin dextrose; hyperbaric oxygen; sodium nitrite; dimercaprol=bal; potassium iodide; vitamin B12; sodium thiosulfate=thiosulphate; potassium permanganate; methionine; haemodialysis; sodium calcium edetate=edta; amyl nitrite; thiamine
botulism antitoxin; levocarnitine=carnitine; ipecacuanha=ipecac; naltrexone; pyridoxine; uridine triacetate; octreotide; dantrolene; cyproheptadine; penicillamine; succimer=dmsa; phentolamine; obidoxime; glucarpidase
bezlotoxumab; biperiden; edrophonium; deferiprone; trientine; benztropine=benzatropine; deferasirox; nalmefene; silibinin
dicobalt edetate; ciraparantag

Brain and pain medicines | Name a benzodiazepine
diazepam=valium; alprazolam=xanax; midazolam; lorazepam=ativan; clonazepam; temazepam; chlordiazepoxide=librium; nitrazepam; oxazepam; clobazam; flunitrazepam=rohypnol; ethyl loflazepate; triazolam; estazolam; remimazolam; flurazepam; lormetazepam; loprazolam
clotiazepam; fludiazepam; nordazepam; camazepam; pinazepam; halazepam; prazepam; medazepam; etizolam; bromazepam; clorazepate; quazepam
climazolam; nimetazepam; cinolazepam; doxefazepam; brotizolam; mexazolam; bentazepam; tofisopam; cloxazolam
diclazepam; flualprazolam; clonazolam; tetrazepam; phenazepam
adinazolam; ketazolam

Hormone, gut and lung medicines | Name an antiemetic
metoclopramide; ondansetron; cyclizine; promethazine; domperidone; prochlorperazine; dexamethasone=steroids; hyoscine=scopolamine=hyoscine hydrobromide=buscopan; haloperidol; granisetron; pyridoxine=vitamin b6; lorazepam; olanzapine; chlorpromazine; hydroxyzine; doxylamine; droperidol; levomepromazine; aprepitant
cinnarizine; cannabis=cannabinoids; ginger; propofol; diphenhydramine; methylprednisolone; mirtazapine; meclizine=meclozine; dronabinol; perphenazine; dimenhydrinate; fosaprepitant; palonosetron
maropitant; amisulpride; trimethobenzamide; betahistine; dolasetron; tropisetron; netupitant; rolapitant; nabilone
buclizine; benzquinamide; trifluoperazine; trimeprazine; alizapride
metopimazine; casopitant

Infection medicines | Name a penicillin
penicillin V=phenoxymethylpenicillin=pen v; penicillin G=benzylpenicillin=pen g=benpen; amoxicillin; co amoxiclav=amoxicillin clavulanate=augmentin; ampicillin; flucloxacillin=fluclox=floxacillin; piperacillin; methicillin=meticillin; oxacillin; ticarcillin; dicloxacillin; procaine benzylpenicillin=procaine penicillin; benzathine benzylpenicillin=benzathine penicillin; pivmecillinam
pivampicillin; bacampicillin; azlocillin; mecillinam; mezlocillin; carbenicillin; temocillin; nafcillin; cloxacillin
propicillin; aspoxicillin; hetacillin; sulbenicillin; talampicillin; metampicillin
clometocillin; penamecillin; pheneticillin; azidocillin
carindacillin; epicillin

Infection medicines | Name a cephalosporin
ceftriaxone; cefalexin=cephalexin; cefotaxime; cefuroxime; ceftazidime; cefixime; cefazolin; cefaclor; cefoxitin; cefadroxil; cefepime; cefradine; ceftaroline; ceftolozane; cefoperazone; cefdinir; cefotetan; cefpodoxime; cefiderocol
cefmetazole; cefotiam; cefonicid; ceftezole; cefroxadine; cefacetrile; cefapirin=cephapirin; cefatrizine; cefazedone; cefalotin=cephalothin; cefamandole; ceftibuten; cefditoren; cefprozil
cefteram; cefcapene; cefpiramide; cefetamet; cefodizime; ceftizoxime; cefmenoxime; cefsulodin; cefminox; ceforanide
cefazaflur; latamoxef=moxalactam; flomoxef; loracarbef; cefozopran; cefpirome
cefaloridine=cephaloridine; ceftobiprole

Microbiology | Name a gram-negative bacterium
E. coli=escherichia coli=e coli o157=escherichia; salmonella=salmonella typhi=salmonella enterica=salmonella typhimurium; pseudomonas=pseudomonas aeruginosa; helicobacter pylori=h pylori=helicobacter; klebsiella=klebsiella pneumoniae=klebsiella oxytoca; neisseria=neisseria meningitidis=meningococcus=neisseria gonorrhoeae=gonococcus; haemophilus influenzae=haemophilus=haemophilus ducreyi; vibrio cholerae=vibrio=cholera; proteus=proteus mirabilis=proteus vulgaris; legionella=legionella pneumophila; campylobacter=campylobacter jejuni; shigella=shigella sonnei=shigella dysenteriae=shigella flexneri; chlamydia=chlamydia trachomatis; bordetella pertussis=bordetella; yersinia=yersinia pestis=yersinia enterocolitica; borrelia=borrelia burgdorferi; acinetobacter=acinetobacter baumannii; bacteroides=bacteroides fragilis; brucella; rickettsia; enterobacter=enterobacter cloacae; treponema=treponema pallidum; leptospira; serratia=serratia marcescens; citrobacter
moraxella=moraxella catarrhalis; providencia; bartonella=bartonella henselae; vibrio parahaemolyticus; aeromonas; burkholderia=burkholderia cepacia=burkholderia pseudomallei; pasteurella=pasteurella multocida; porphyromonas; ehrlichia; fusobacterium=fusobacterium necrophorum; francisella=francisella tularensis; anaplasma; prevotella; coxiella=coxiella burnetii; hafnia; spirillum; cardiobacterium=cardiobacterium hominis; moraxella lacunata
raoultella; pantoea; sphingomonas; elizabethkingia; edwardsiella; cronobacter; veillonella; aggregatibacter; morganella=morganella morganii; capnocytophaga=capnocytophaga canimorsus; kingella=kingella kingae; eikenella=eikenella corrodens; stenotrophomonas=stenotrophomonas maltophilia
akkermansia; arcobacter; streptobacillus; ralstonia; achromobacter; chryseobacterium; orientia; tannerella
plesiomonas; ochrobactrum

Microbiology | Name a gram-positive bacterium
streptococcus=strep=streptococcus pyogenes=strep pyogenes=group a strep=group a streptococcus=gas=group a beta haemolytic strep; staphylococcus aureus=staph aureus=mrsa=staphylococcus=staph; clostridioides difficile=clostridium difficile=c difficile=c diff=c dif; streptococcus pneumoniae=pneumococcus=strep pneumoniae; clostridium botulinum=c botulinum; bacillus anthracis=anthrax=b anthracis; clostridium perfringens=c perfringens; clostridium tetani=c tetani; staphylococcus epidermidis=staph epidermidis=staph epi=coagulase negative staphylococcus; listeria=listeria monocytogenes; enterococcus=enterococcus faecalis=vre; streptococcus agalactiae=group b strep=group b streptococcus=gbs; corynebacterium diphtheriae=corynebacterium=diphtheria; bacillus cereus; streptococcus viridans=viridans streptococci=strep viridans=viridans strep; enterococcus faecium; staphylococcus saprophyticus=staph saprophyticus; actinomyces=actinomyces israelii; cutibacterium acnes=propionibacterium acnes=p acnes=c acnes; streptococcus bovis=streptococcus gallolyticus=strep bovis; bacillus subtilis
lactobacillus; streptococcus mutans=strep mutans; staphylococcus hominis; streptococcus mitis=strep mitis; streptomyces; streptococcus anginosus=strep anginosus=streptococcus milleri=strep milleri; rhodococcus=rhodococcus equi; bifidobacterium; lactococcus; leuconostoc; staphylococcus pseudintermedius; staphylococcus haemolyticus; staphylococcus lugdunensis; micrococcus
nocardia; pediococcus; gordonia; gardnerella=gardnerella vaginalis; gemella; aerococcus; arcanobacterium; tropheryma whipplei; peptostreptococcus; erysipelothrix=erysipelothrix rhusiopathiae
tsukamurella; peptoniphilus; eubacterium; mobiluncus; paenibacillus; granulicatella
abiotrophia; finegoldia
? clostridium; bacillus

Microbiology | Name a human herpesvirus or the common name for one
herpes simplex=hsv=herpes simplex 1=hsv1=hhv1=cold sore=cold sores=hsv type 1=herpes simplex virus 1=human herpesvirus 1=herpes simplex type 1; varicella zoster=vzv=chickenpox=hhv3=shingles=varicella=zoster=herpes zoster; Epstein-Barr=ebv=hhv4=mononucleosis=mono
cytomegalovirus=cmv=hhv5; Kaposi sarcoma associated herpesvirus=kshv=hhv8=human herpesvirus 8
herpes simplex 2=hsv2=hhv2=genital herpes=hsv type 2=herpes simplex virus 2=herpes simplex type 2=herpes simplex virus type 2
HHV6=human herpesvirus 6=roseola=hhv6a=hhv6b=sixth disease=roseola infantum=exanthem subitum
HHV7=human herpesvirus 7
? herpes

Microbiology | Name a helminth (worm) that infects humans
tapeworm=taenia=taenia solium=pork tapeworm; hookworm=ancylostoma=ancylostoma duodenale=necator americanus=necator; threadworm=pinworm=enterobius=enterobius vermicularis; roundworm=ascaris=ascaris lumbricoides=ascariasis; schistosoma=schistosoma mansoni=schistosoma haematobium=schistosome=blood fluke=schistosomiasis=bilharzia=schistosoma japonicum; echinococcus=echinococcus granulosus=hydatid=dog tapeworm=echinococcus multilocularis; toxocara=toxocara canis; whipworm=trichuris=trichuris trichiura; strongyloides=strongyloides stercoralis=strongyloidiasis; loa loa=eye worm=african eye worm; onchocerca volvulus=onchocerca=river blindness; fasciola hepatica=fasciola=liver fluke; taenia saginata=beef tapeworm; wuchereria bancrofti=wuchereria=filaria=filariasis=elephantiasis; trichinella=trichinella spiralis; dracunculus medinensis=guinea worm=dracunculus=dracunculiasis; diphyllobothrium latum=diphyllobothrium=fish tapeworm=dibothriocephalus latus; clonorchis=clonorchis sinensis=chinese liver fluke; paragonimus=paragonimus westermani=lung fluke
hymenolepis nana=hymenolepis=dwarf tapeworm; hymenolepis diminuta; capillaria; anisakis; spirometra; dirofilaria; schistosoma intercalatum; taenia multiceps; dipylidium caninum=dipylidium; ancylostoma braziliense; brugia malayi=brugia; angiostrongylus=angiostrongylus cantonensis; opisthorchis
brugia timori; oesophagostomum; trichostrongylus; heterophyes; metagonimus; baylisascaris; fasciolopsis buski=fasciolopsis; gnathostoma; mansonella
bertiella; dicrocoelium; mammomonogamus; ternidens; echinostoma
dioctophyma; thelazia
? fluke

Infection medicines | Name an antifungal
fluconazole; clotrimazole; amphotericin B=amphotericin; itraconazole; nystatin; terbinafine; ketoconazole; griseofulvin; miconazole; voriconazole; caspofungin; posaconazole; econazole; amorolfine; anidulafungin; micafungin; flucytosine; gentian violet=crystal violet; benzoic acid=whitfields ointment; selenium sulfide; undecylenic acid=undecenoic acid
natamycin; sulconazole; hachimycin; terconazole; tolnaftate; fenticonazole; sertaconazole; efinaconazole; butenafine; naftifine; tioconazole; ciclopirox; ibrexafungerp; rezafungin; isavuconazole
croconazole; omoconazole; abafungin; clioquinol; fosravuconazole; opelconazole; isoconazole; butoconazole; bifonazole; luliconazole; oxiconazole
fosfluconazole; haloprogin; lanoconazole; neticonazole; flutrimazole; eberconazole
tavaborole; oteseconazole

Microbiology | Name a Plasmodium species that causes human malaria
falciparum=plasmodium falciparum=p falciparum=falciparum malaria; vivax=plasmodium vivax=p vivax=vivax malaria
ovale=plasmodium ovale=p ovale; malariae=plasmodium malariae=p malariae
knowlesi=plasmodium knowlesi=p knowlesi; brasilianum=plasmodium brasilianum
ovale wallikeri=plasmodium ovale wallikeri; ovale curtisi=plasmodium ovale curtisi
simium=plasmodium simium=p simium; cynomolgi=plasmodium cynomolgi=p cynomolgi

Infection medicines | Name a drug used to treat tuberculosis
isoniazid; rifampicin=rifampin=rifater=rifinah; ethambutol; pyrazinamide; streptomycin; moxifloxacin; bedaquiline; ciprofloxacin; amikacin; levofloxacin; linezolid; rifabutin; rifapentine; para aminosalicylic acid=pas=p aminosalicylic acid
dexamethasone=prednisolone=steroids; thalidomide; clarithromycin; kanamycin; imipenem; ofloxacin; meropenem; cycloserine; clofazimine; pretomanid
thioacetazone=amithiozone; viomycin; capreomycin; terizidone; prothionamide=protionamide; ethionamide; delamanid
quabodepistat; delpazolid; sutezolid; gatifloxacin
morinamide; enviomycin

Microbiology | Name a disease spread by ticks
Lyme=lyme disease=borreliosis=borrelia; Rocky mountain spotted fever=rmsf=spotted fever=rickettsia; tick borne encephalitis=tbe; tularaemia; babesiosis=babesia; ehrlichiosis; Q fever; boutonneuse fever=mediterranean spotted fever=tick typhus; African tick bite fever; Crimean Congo haemorrhagic fever=cchf=crimean congo; relapsing fever=tick borne relapsing fever; anaplasmosis
Japanese spotted fever; alpha gal syndrome=alpha gal; bourbon virus; Colorado tick fever; Deer tick virus; Heartland virus; southern tick associated rash illness=stari; tick paralysis
Queensland tick typhus; severe fever with thrombocytopenia syndrome=sfts; Borrelia miyamotoi=hard tick relapsing fever; Siberian tick typhus; Powassan=powassan virus disease; Omsk haemorrhagic fever
louping ill; Kyasanur forest disease; Rickettsia parkeri
neoehrlichiosis; Alkhurma

Infection medicines | Name an antiretroviral for HIV
zidovudine=azt; tenofovir=tenofovir disoproxil=tenofovir alafenamide=truvada=descovy; ritonavir; lamivudine; efavirenz; emtricitabine; dolutegravir=tivicay; nevirapine; abacavir; atazanavir; raltegravir=isentress; darunavir; bictegravir; didanosine=ddi; lopinavir; stavudine=d4t
rilpivirine; etravirine; elvitegravir; maraviroc; cabotegravir; enfuvirtide=t20; indinavir; saquinavir; nelfinavir; fostemsavir; doravirine
amprenavir; zalcitabine; delavirdine; tipranavir; fosamprenavir; lenacapavir; ibalizumab
ainuovirine; albuvirtide; dapivirine; cobicistat
elsulfavirine; islatravir

Heart and lungs | Name a heart valve lesion or murmur cause
aortic stenosis=as=aortic valve stenosis; mitral regurgitation=mitral incompetence=mr=mitral regurg=mitral insufficiency=mitral valve regurgitation=papillary muscle rupture; mitral stenosis=ms; aortic regurgitation=aortic incompetence=ar=aortic insufficiency=aortic regurg; ventricular septal defect=vsd; mitral valve prolapse=mitral prolapse=mvp; rheumatic heart disease=rheumatic fever; tricuspid regurgitation=tr=tricuspid regurg=tricuspid incompetence=tricuspid insufficiency; atrial septal defect=asd; bicuspid aortic valve=bicuspid valve=bicuspid; patent ductus arteriosus=pda; infective endocarditis=endocarditis; innocent murmur=flow murmur=innocent=functional murmur; aortic sclerosis
pulmonary stenosis=pulmonic stenosis=pulmonary valve stenosis; pulmonary regurgitation=pulmonic regurgitation=pulmonary regurg; hypertrophic cardiomyopathy=hocm=hcm=hypertrophic obstructive cardiomyopathy; tricuspid stenosis; tetralogy of Fallot=tof; coarctation of the aorta=coarctation; supravalvular stenosis=williams syndrome; carcinoid heart disease=carcinoid; Marfan syndrome
aortic dissection; Libman Sacks endocarditis=libman sacks; mitral annular calcification; endocardial cushion defect=atrioventricular septal defect; Ebstein's anomaly=ebstein; atrial myxoma=myxoma
ankylosing spondylitis; subaortic membrane; syphilitic aortitis; endocardial fibroelastosis
papillary fibroelastoma; parachute mitral valve

Heart and lungs | Name a cyanotic congenital heart defect
tetralogy of Fallot=fallots=tof=fallots tetralogy; transposition of the great arteries=transposition=tga=transposition of the great vessels; tricuspid atresia; truncus arteriosus=persistent truncus arteriosus; hypoplastic left heart syndrome=hypoplastic left heart=hlhs; total anomalous pulmonary venous drainage=tapvd=tapvr=total anomalous pulmonary venous return
pulmonary atresia; Eisenmenger=eisenmengers; univentricular heart=single ventricle=double inlet left ventricle
double outlet right ventricle=dorv; critical pulmonary stenosis
Ebstein's anomaly=ebstein; pulmonary arteriovenous malformation
heterotaxy; common atrium

Heart and blood medicines | Name an antiarrhythmic drug or class
beta blocker=class 2=class ii; calcium channel blocker=ccb=class 4=class iv; amiodarone; digoxin=cardiac glycoside; adenosine; verapamil; diltiazem; bisoprolol; sodium channel blocker=class 1=class i=class 1a=class 1b=class 1c=class ia=class ib=class ic; potassium channel blocker=class 3=class iii; lidocaine=lignocaine; propranolol; metoprolol; carvedilol; sotalol; flecainide; magnesium=magnesium sulfate
quinidine; procainamide; esmolol; disopyramide; dronedarone; propafenone; phenytoin; atenolol; nadolol; vernakalant; dofetilide; ibutilide
encainide; aprindine; sparteine; tocainide; landiolol; ajmaline; ivabradine; mexiletine
pilsicainide; cibenzoline; moracizine=moricizine; tedisamil; bretylium
prajmaline; lorcainide

Heart and lungs | Name a lung volume or capacity
tidal volume=tidal=tv; vital capacity=vc=forced vital capacity=fvc; total lung capacity=tlc; residual volume=residual=rv; functional residual capacity=frc
expiratory reserve volume=erv=expiratory reserve; inspiratory reserve volume=irv=inspiratory reserve; closing volume
slow vital capacity; inspiratory capacity=ic
inspiratory vital capacity
closing capacity

Heart and lungs | Name a feature of tetralogy of Fallot
pulmonary stenosis=right ventricular outflow tract obstruction=rvot obstruction=pulmonic stenosis=rvoto=infundibular stenosis=pulmonary valve stenosis=right ventricular outflow obstruction=subpulmonary stenosis=pulmonary artery stenosis=ps
right ventricular hypertrophy=rvh=rv hypertrophy=right ventricle hypertrophy
ventricular septal defect=vsd
-
overriding aorta=overriding of the aorta=aortic override

Heart and lungs | Name an ECG wave, segment or interval
T wave=t; P wave=p; QRS complex=qrs; ST segment=st; PR interval=pr=pq interval; S wave=s; R wave=r; Q wave=q; QT interval=qt=qtc=corrected qt; U wave=u
delta wave=delta; RR interval=rr; j point; f wave=flutter wave=f; j wave=osborn wave=osborn; r prime wave
PR segment; PP interval; QS complex; TU interval
QTc interval; fibrillatory wave
epsilon wave=epsilon; TP segment

Heart and lungs | Name a branch or segment of the coronary arteries
right coronary=rca; left anterior descending=lad=anterior interventricular=widowmaker=anterior descending; left main=left main stem=left coronary=lms=lca=left coronary artery=lmca=left main coronary artery; circumflex=left circumflex=lcx=cx; posterior descending=pda=posterior interventricular=right posterior descending; acute marginal=right marginal; diagonal=d1=first diagonal; obtuse marginal=om=om1=marginal
posterolateral=plv=posterior left ventricular; sinoatrial nodal=sa nodal=sa node=sinoatrial node=sinus node artery; ramus intermedius=intermediate=ramus; right ventricular branch
atrioventricular nodal=av nodal=av node artery; left posterior descending; conus=conal=conus branch
inferior interventricular; septal perforator=septal
Kugel's artery; Vieussens

Heart and lungs | Name a cause of clubbing
lung cancer=bronchial carcinoma=bronchogenic carcinoma=bronchial cancer=carcinoma of the lung=nsclc; cystic fibrosis; cirrhosis=liver cirrhosis=chronic liver disease; idiopathic pulmonary fibrosis=pulmonary fibrosis=ild=interstitial lung disease; infective endocarditis=endocarditis; bronchiectasis; HIV; cyanotic heart disease=congenital heart disease=cyanotic congenital heart disease=tetralogy of fallot=eisenmenger=tof; inflammatory bowel disease=ibd; lung abscess; lymphoma; ulcerative colitis; mesothelioma; idiopathic; Crohn's; empyema
Graves'=thyroid acropachy=hyperthyroidism; tuberculosis; familial=hereditary; coeliac; atrial myxoma; asbestosis; oesophageal cancer; laxative abuse; asbestos; tropical sprue; pulmonary metastases
Hodgkin's lymphoma; hepatocellular carcinoma; subclavian aneurysm; nasopharyngeal carcinoma; sarcoidosis; arteriovenous malformation=arteriovenous fistula; primary biliary cholangitis; hepatopulmonary syndrome
prostaglandins; aspergillosis; acromegaly; achalasia; hypertrophic osteoarthropathy
pachydermoperiostosis; palmoplantar keratoderma

Hormone, gut and lung medicines | Name an inhaled medicine for asthma or COPD
beclometasone=beclomethasone=ics=inhaled corticosteroid=corticosteroid=steroid=steroids; salbutamol=albuterol=ventolin=saba; tiotropium=lama; salmeterol=laba; budesonide; ipratropium; fluticasone; formoterol; terbutaline; oxygen; adrenaline=epinephrine; magnesium sulfate=magnesium; hypertonic saline; mometasone; umeclidinium; indacaterol; glycopyrronium=glycopyrrolate
levalbuterol; vilanterol; cromoglicate=cromoglycate=cromolyn=sodium cromoglicate=sodium cromoglycate; triamcinolone; betamethasone; fenoterol; nedocromil; ensifentrine; revefenacin; ciclesonide; olodaterol; aclidinium
arformoterol; abediterol; isoprenaline; oxitropium; flunisolide; procaterol; isoetarine; pirbuterol
batefenterol; navafenterol; hexoprenaline; tulobuterol; orciprenaline=metaproterenol
reproterol; bitolterol

Heart and lungs | Name a type of shock
septic=sepsis; anaphylactic=anaphylaxis; hypovolaemic; neurogenic=spinal; cardiogenic=cardiac; haemorrhagic=haemorrhage
obstructive=tamponade=tension pneumothorax; distributive; burn=burns; toxic
endocrine=adrenal=addisonian=adrenal crisis; traumatic
endotoxic; hyperdynamic
vasoplegic; dissociative

Physiology | Name a hormone made by the anterior pituitary
growth hormone=gh=somatotropin=hgh=human growth hormone; TSH=thyroid stimulating hormone=thyrotropin; ACTH=adrenocorticotropic hormone=corticotropin; FSH=follicle stimulating hormone=follitropin; LH=luteinising hormone=luteinizing hormone=luteinizing=luteinising=lutropin
prolactin=prl; gonadotrophin=gonadotropin
MSH=melanocyte stimulating hormone
beta endorphin
beta lipotropin=lipotropin

Physiology | Name a gut hormone
ghrelin; gastrin; GLP1=glucagon like peptide 1=incretin=glp; cholecystokinin=cck; secretin; GIP=glucose dependent insulinotropic peptide=gastric inhibitory peptide=gastric inhibitory polypeptide=glucose dependent insulinotropic polypeptide; somatostatin; motilin; insulin; vasoactive intestinal peptide=vip=vasoactive intestinal polypeptide; serotonin=5ht; peptide yy=pyy; histamine
leptin; glucagon; amylin; pancreatic polypeptide=pp; insulin like peptide 5; GLP2=glucagon like peptide 2; gastrin releasing peptide=grp; galanin
enkephalin; neurotensin; FGF19; enteroglucagon; guanylin; oxyntomodulin
prouroguanylin; glicentin; uroguanylin
xenin; obestatin

Physiology | Name an essential amino acid
lysine; tryptophan; methionine; leucine
phenylalanine; threonine
valine
isoleucine
histidine

Physiology | Name a vitamin, by letter or chemical name
vitamin D=cholecalciferol=ergocalciferol=calciferol=vit d=vitamin d2=vitamin d3=calcitriol; vitamin C=ascorbic acid=vit c=ascorbate; vitamin E=tocopherol=vit e; vitamin K=phylloquinone=vit k=vitamin k1=phytomenadione; vitamin A=retinol=vit a; vitamin B12=cobalamin=cyanocobalamin=hydroxocobalamin=vit b12
thiamine=vitamin b1; folate=folic acid=vitamin b9; riboflavin=vitamin b2; niacin=vitamin b3=nicotinic acid=nicotinamide=niacinamide
pyridoxine=vitamin b6=pyridoxal; pantothenic acid=vitamin b5=pantothenate; biotin=vitamin b7
methylcobalamin; pyridoxamine
tocotrienol; menaquinone=vitamin k2

Physiology | Name a clotting factor, by number or name
factor 8=factor viii=antihaemophilic factor=8=viii=fviii=f8=factor eight; factor 9=factor ix=christmas factor=9=ix=fix=f9=factor nine=christmas; fibrinogen=factor 1=factor i=fibrin=1=i; prothrombin=factor 2=factor ii=thrombin=2=ii=fii=f2; factor 10=factor x=stuart prower factor=10=x=fx=f10=factor ten=stuart=factor 10a=factor xa; factor 5=factor v=proaccelerin=5=v=fv=f5; factor 7=factor vii=proconvertin=7=vii=fvii=f7; tissue factor=factor 3=factor iii=thromboplastin=3=iii
calcium=factor 4=factor iv=4=iv; factor 12=factor xii=hageman factor=12=xii=fxii=f12=hageman; factor 11=factor xi=plasma thromboplastin antecedent=11=xi=fxi=f11; protein S; protein C
antithrombin; kallikrein; factor 13=factor xiii=fibrin stabilising factor=fibrin stabilizing factor=13=xiii=fxiii=f13
high molecular weight kininogen=hmwk=fitzgerald factor=kininogen; von Willebrand factor=vwf=von willebrand
protein Z; prekallikrein=fletcher factor

Physiology | Name an intermediate of the citric acid (Krebs) cycle
citrate=citric acid; succinate=succinic acid; oxaloacetate=oxaloacetic acid=oaa; alpha ketoglutarate=ketoglutarate=2 oxoglutarate=alpha ketoglutaric acid=akg=oxoglutarate=alpha oxoglutarate=2 ketoglutarate=ketoglutaric acid; malate=malic acid
fumarate=fumaric acid; succinyl CoA=succinyl coenzyme a
isocitrate=isocitric acid
cis aconitate=aconitate
oxalosuccinate

Physiology | Name a class of immunoglobulin or its subclass
IgG=g=gamma=immunoglobulin g; IgM=m=immunoglobulin m; IgA=a=immunoglobulin a; IgE=e=immunoglobulin e; IgD=d=immunoglobulin d
IgG4; IgG1
IgA1; IgG3
IgG2
IgA2

Physiology | Name a part of the nephron or collecting system
loop of Henle=henles loop=henle=loh; glomerulus=glomeruli; collecting duct=cortical collecting duct=medullary collecting duct; Bowman's capsule=bowmans space; proximal convoluted tubule=pct=proximal tubule; distal convoluted tubule=dct=distal tubule; descending limb=thin descending limb=descending loop of henle; thick ascending limb=ascending limb=ascending loop of henle=tal=thick ascending loop of henle; connecting tubule
renal corpuscle; juxtaglomerular apparatus=jga; macula densa; principal cell; vascular pole; urinary pole
intercalated cell; thin ascending limb; initial collecting tubule; inner medullary collecting duct
outer medullary collecting duct; podocyte
papillary duct=duct of bellini; pars recta=proximal straight tubule
? ascending limb of loop of henle; limb

Physiology | Name a hormone or enzyme that controls blood pressure
adrenaline=epinephrine; aldosterone; renin; angiotensin II=angiotensin 2=angiotensin ii=angiotensin=angiotensin 1; ACE=angiotensin converting enzyme; ADH=antidiuretic hormone=vasopressin=avp; noradrenaline=norepinephrine; cortisol; BNP=brain natriuretic peptide=b type natriuretic peptide; atrial natriuretic peptide=anp=atrial natriuretic factor=anf; endothelin=endothelin 1; dopamine; nitric oxide=nitric oxide synthase; thyroxine; bradykinin; angiotensinogen
angiotensin 1 7; 21 hydroxylase; angiotensin iii; neuropeptide y; 11 beta hydroxylase; ACE2=angiotensin converting enzyme 2; urotensin 2=urotensin ii; prostaglandin e2; calcitonin gene related peptide; C type natriuretic peptide=cnp; vasoactive intestinal peptide
aldosterone synthase; 11 beta hydroxysteroid dehydrogenase; thromboxane; kallikrein; prostacyclin; neprilysin; adrenomedullin
kallidin; apelin; vasopressinase; chymase
urodilatin; renalase

Physiology | Name a type of white blood cell
lymphocyte; neutrophil=polymorph=pmn=polymorphonuclear leucocyte=polymorphonuclear; monocyte; eosinophil; basophil; T cell=t lymphocyte; B cell=b lymphocyte; natural killer=nk; macrophage; cytotoxic T=cd8=killer t cell=cd8 t cell=killer t=cytotoxic t lymphocyte=ctl; T helper=cd4=helper t cell=cd4 t cell=helper t=t helper lymphocyte; plasma cell; mast; dendritic; Th2; Th1; kupffer
histiocyte; memory T; memory B; band=band neutrophil; regulatory T=treg; natural killer T=nkt; naive T; naive B; tissue resident memory T; B1 cell; gamma delta T; neutrophil band
Tfh=follicular helper T; innate lymphoid=ilc; atypical lymphocyte; alveolar macrophage; plasmacytoid dendritic; Langerhans; Th9; Th17; metamyelocyte
lymphoblast; plasmablast; myeloblast; promyelocyte; myelocyte
Th22; mucosal associated invariant T=MAIT
? granulocyte

Gut, kidney, glands | Name a cause of acute pancreatitis
alcohol; gallstones=cholelithiasis=biliary=choledocholithiasis; hypertriglyceridaemia=hyperlipidaemia=high triglycerides=hypertriglyceridemia; trauma=blunt trauma; steroids=corticosteroids; mumps; ERCP; hepatitis B; pregnancy; hiv; pancreatic cancer; lupus; autoimmune; biliary sludge=microlithiasis; peptic ulcer; idiopathic; statins; tetracycline; hypercalcaemia=hyperparathyroidism; azathioprine; choledochal cyst; Crohn's; drugs=medication; smoking; ACE inhibitors; coxsackie B=coxsackievirus; hereditary=prss1; oestrogen
cystic fibrosis; valproate=sodium valproate=valproic acid; salmonella; hypothermia; ischaemia; pancreatic duct stricture; vasculitis; sphincter of oddi dysfunction; mycoplasma; furosemide; metronidazole; cytomegalovirus; ampullary tumour; organophosphates; pancreas divisum; ascaris; GLP1 agonists=exenatide=semaglutide; mercaptopurine; thiazides=bendroflumethiazide; didanosine
pentamidine; cannabis; renal transplant; brown recluse spider; scorpion sting=scorpion venom=scorpion; igg4 related disease; Kawasaki; annular pancreas; afferent loop obstruction; codeine; paracetamol; propofol; tamoxifen; legionella
varicella zoster; leptospirosis; duodenal diverticulum; isotretinoin; sulfonamides; DPP4 inhibitors; asparaginase; mesalazine; brentuximab
clonorchis; sodium stibogluconate

Gut, kidney, glands | Name a cause of cirrhosis
alcohol=alcoholic liver disease; hepatitis B=hbv=chronic hepatitis b; hepatitis C=hcv=chronic hepatitis c; non alcoholic fatty liver disease=nafld=nash=masld=fatty liver=mash=non alcoholic steatohepatitis=steatohepatitis=metabolic dysfunction associated steatotic liver disease=obesity; haemochromatosis=iron overload=iron; Wilson's; autoimmune hepatitis=aih; primary biliary cholangitis=pbc=primary biliary cirrhosis; hepatitis D; cystic fibrosis; primary sclerosing cholangitis=psc; secondary biliary cirrhosis; alpha 1 antitrypsin deficiency=alpha1 antitrypsin deficiency=a1at deficiency=a1at=alpha 1 antitrypsin=a1atd; methotrexate; Budd-Chiari; biliary atresia; cryptogenic
cardiac cirrhosis=congestive hepatopathy=right heart failure=heart failure=cardiac; vitamin A toxicity; Indian childhood cirrhosis; glycogen storage disease; niemann pick; urea cycle disorder; hereditary fructose intolerance; arsenic; congenital hepatic fibrosis; lysosomal acid lipase deficiency; hereditary haemorrhagic telangiectasia; sarcoidosis
schistosomiasis; porphyria; amiodarone; veno occlusive disease; isoniazid; Gaucher's; constrictive pericarditis; igg4 related cholangitis; progressive familial intrahepatic cholestasis
choledochal cyst; methyldopa; galactosaemia; Alagille; tyrosinaemia
abetalipoproteinaemia; jejunoileal bypass
? hepatitis

Gut, kidney, glands | Name a type of kidney stone
calcium oxalate=oxalate; uric acid=urate; struvite=magnesium ammonium phosphate=staghorn=triple phosphate=staghorn calculus=infection stone=infection; calcium phosphate; ciprofloxacin; cystine; 2 8 dihydroxyadenine=dihydroxyadenine; carbonate apatite; ammonium urate; melamine
ephedrine; apatite=hydroxyapatite; ceftriaxone; xanthine; sulfamethoxazole; sulfadiazine
aciclovir; indinavir; atazanavir; triamterene
whewellite; brushite
weddellite; guaifenesin
? calcium

Gut, kidney, glands | Name a cause of nephrotic syndrome
minimal change disease=minimal change=mcd=minimal change nephropathy; diabetes=diabetic nephropathy; lupus=lupus nephritis=sle; focal segmental glomerulosclerosis=fsgs=focal glomerulosclerosis; membranous nephropathy=membranous=membranous glomerulonephritis; HIV=hivan=hiv associated nephropathy; obesity; tuberculosis; amyloidosis=amyloid; bisphosphonates=pamidronate; membranoproliferative glomerulonephritis=mpgn=mesangiocapillary glomerulonephritis=membranoproliferative=mesangiocapillary; malignancy=cancer; hepatitis B; hepatitis C; heroin; myeloma=multiple myeloma; pre eclampsia; lithium; syphilis; NSAIDs; IgA nephropathy
penicillamine; GOLD; congenital nephrotic syndrome=finnish type; light chain deposition disease; mercury; sickle cell; bee sting; post streptococcal; malaria; nail patella syndrome; rheumatoid arthritis; lymphoma; leprosy; Hodgkin lymphoma; interferon
reflux nephropathy; lcat deficiency; Fabry's; sarcoidosis; schistosomiasis; bevacizumab; nephrin mutation; collapsing glomerulopathy; Alport's; probenecid; fibrillary glomerulonephritis
mesangial proliferative glomerulonephritis; c3 glomerulopathy; sirolimus; captopril; Sjogren's; cryoglobulinaemia; Henoch Schonlein purpura
lipoprotein glomerulopathy; Denys Drash

Gut, kidney, glands | Name a hormone made by the adrenal gland
adrenaline=epinephrine=catecholamines; cortisol=hydrocortisone=glucocorticoid=glucocorticoids=corticosteroids; noradrenaline=norepinephrine; aldosterone=mineralocorticoid=mineralocorticoids; dopamine; DHEA=dehydroepiandrosterone=dheas=androgens=androgen=sex hormones; androstenedione; testosterone; cortisone; corticosterone
pregnenolone; oestrogen; 17 hydroxyprogesterone; progesterone; dhea sulfate; 11 deoxycorticosterone=deoxycorticosterone
17 hydroxypregnenolone; 11 deoxycortisol=deoxycortisol; enkephalin; adrenomedullin
chromogranin A; metanephrine
11 ketotestosterone; 18 hydroxycorticosterone

Gut, kidney, glands | Name a cause of a raised anion gap acidosis
lactic acidosis=lactate=lactic acid=sepsis; diabetic ketoacidosis=dka=ketoacidosis=ketones; uraemia=renal failure=kidney failure=ckd=aki=acute kidney injury=chronic kidney disease; aspirin=salicylate=salicylates=aspirin overdose=salicylate poisoning; alcoholic ketoacidosis=alcohol; methanol=methanol poisoning; ibuprofen; ethylene glycol=antifreeze; metformin; iron; shock; liver failure; short bowel; cardiac arrest; carbon monoxide; seizure; sulfuric acid
starvation ketoacidosis=starvation; cyanide; ischaemic bowel=mesenteric ischaemia; formaldehyde; isoniazid; rhabdomyolysis; paraldehyde; phenformin; D lactate=d lactic acidosis; mitochondrial disease; glycogen storage disease; adrenaline
hydrogen sulfide; formic acid; organic acidaemia=inborn errors of metabolism; thiamine deficiency; propylene glycol; paracetamol=acetaminophen; propofol; diethylene glycol
salbutamol; zidovudine=stavudine; linezolid; methylmalonic acidaemia; flucloxacillin
pyroglutamic acid=5 oxoproline=oxoproline; toluene

Gut, kidney, glands | Name an abdominal hernia
inguinal=direct inguinal=indirect inguinal=direct=indirect; hiatus=hiatal=sliding hiatus=paraoesophageal=rolling hiatus=sliding=rolling; umbilical; femoral; incisional=ventral=port site; internal; epigastric; paraumbilical; diaphragmatic=congenital diaphragmatic; obturator; parastomal; Spigelian; Richter's
sportsman's; Petersen's; lumbar=petits=grynfeltts; foramen of Winslow; interparietal=interstitial; de Garengeot's; sciatic; perineal; pantaloon
gastroschisis; Morgagni; omphalocele=exomphalos; Maydl's; Amyand's; Littre's
transmesenteric; Grynfeltt; paraduodenal; Bochdalek
supravesical; Velpeau

Gut, kidney, glands | Name a tumour seen in the MEN syndromes
pituitary=pituitary adenoma=pituitary tumour; parathyroid=parathyroid adenoma=parathyroid hyperplasia=parathyroid tumour; pancreas=pancreatic neuroendocrine tumour=pancreatic=islet cell tumour=islet cell; phaeochromocytoma=pheo=feochromocytoma=adrenal=phaeo; medullary thyroid carcinoma=medullary thyroid cancer=thyroid=mtc=medullary thyroid=thyroid c cell=medullary; mucosal neuroma=neuroma; insulinoma; prolactinoma; gastrinoma; non functioning pancreatic
growth hormone secreting tumour=somatotropinoma; pancreatic polypeptide tumour=ppoma; gastric carcinoid; bronchial carcinoid; ACTH secreting tumour; thymic carcinoid=carcinoid; adrenocortical adenoma=adrenocortical
meningioma; lipoma; leiomyoma; vipoma; glucagonoma
somatostatinoma; ganglioneuroma; angiofibroma
collagenoma; thyrotropinoma

Gut, kidney, glands | Name an extra-intestinal feature of inflammatory bowel disease
arthritis=arthropathy=enteropathic arthritis=joint pain=arthralgia=peripheral arthritis; erythema nodosum; mouth ulcers=aphthous ulcers=oral ulcers=stomatitis; uveitis=iritis=anterior uveitis; pyoderma gangrenosum; primary sclerosing cholangitis=psc; gallstones; ankylosing spondylitis=sacroiliitis; thrombocytosis; episcleritis; growth failure=stunted growth; kidney stones=renal stones=oxalate stones; fatty liver; interstitial lung disease; deep vein thrombosis; anaemia; osteoporosis; clubbing
psoriasis; b12 deficiency; thrombosis=venous thromboembolism=dvt=vte=pulmonary embolism; pancreatitis; conjunctivitis; myocarditis; pericarditis; glomerulonephritis; enthesitis; scleritis; Sweet's syndrome; autoimmune hepatitis
peripheral neuropathy; orbital myositis; autoimmune haemolytic anaemia; granulomatous hepatitis; retinal vasculitis; avascular necrosis; vitiligo; amyloidosis; pleurisy
demyelination; bronchiectasis; cholangiocarcinoma; hydronephrosis; dactylitis
pyostomatitis vegetans; metastatic crohn's

Blood and cancer | Name a type of leukaemia
ALL=acute lymphoblastic=acute lymphoblastic leukaemia=acute lymphocytic=acute lymphocytic leukaemia; AML=acute myeloid=acute myeloid leukaemia=acute myelogenous=acute myelogenous leukaemia; CML=chronic myeloid=chronic myeloid leukaemia=chronic myelogenous=chronic myelogenous leukaemia; CLL=chronic lymphocytic=chronic lymphocytic leukaemia; hairy cell=hairy cell leukaemia; APML=acute promyelocytic=acute promyelocytic leukaemia=apl=promyelocytic; T cell ALL=t all; plasma cell=plasma cell leukaemia; chronic myelomonocytic=cmml=chronic myelomonocytic leukaemia; B cell ALL=b all; philadelphia positive=philadelphia chromosome positive ALL; early T precursor; core binding factor; mast cell
adult T cell leukaemia=atll=htlv1 leukaemia; aggressive nk cell; mixed phenotype=biphenotypic=mixed phenotype acute leukaemia; hairy cell variant; acute undifferentiated; chronic eosinophilic=chronic eosinophilic leukaemia; acute eosinophilic; atypical chronic myeloid; erythroleukaemia=acute erythroid; chronic neutrophilic=chronic neutrophilic leukaemia
acute monocytic; acute basophilic; large granular lymphocytic=lgl=large granular lymphocytic leukaemia; acute myelomonocytic; juvenile myelomonocytic=jmml; blastic nk cell; acute megakaryoblastic=acute megakaryoblastic leukaemia
Burkitt; prolymphocytic=prolymphocytic leukaemia; basophilic; hypereosinophilic
blastic plasmacytoid dendritic cell; transient abnormal myelopoiesis

Blood and cancer | Name a cause of microcytic anaemia
iron deficiency=iron deficiency anaemia=ida=low iron=iron def; blood loss=gi bleed=gastrointestinal bleeding=menorrhagia=heavy periods; thalassaemia=beta thalassaemia=alpha thalassaemia=beta thalassaemia trait=alpha thalassaemia trait=thalassaemia trait; anaemia of chronic disease=chronic disease=chronic inflammation=anaemia of chronic inflammation; pregnancy; coeliac; sideroblastic=sideroblastic anaemia; gastrectomy; lead poisoning=lead; vegetarian diet=poor diet; colorectal cancer; malnutrition; peptic ulcer; hookworm; haemoglobin C
haemoglobin E=hbe; haemoglobin h=hbh; copper deficiency; haemoglobin constant spring; aluminium toxicity; inflammatory bowel disease; zinc toxicity; renal cell carcinoma; vitamin b6 deficiency=pyridoxine deficiency; iridia=iron refractory iron deficiency anaemia
Hodgkin lymphoma; haemoglobin Lepore; hereditary haemorrhagic telangiectasia; helicobacter pylori; atrophic gastritis; schistosomiasis; isoniazid
pulmonary haemosiderosis; linezolid; erythropoietic protoporphyria; angiodysplasia
atransferrinaemia; dmt1 deficiency

Blood and cancer | Name a cause of macrocytosis
alcohol; vitamin B12 deficiency=b12 deficiency=pernicious anaemia=b12=cobalamin deficiency; folate deficiency=folate=folic acid deficiency; hypothyroidism; blood loss=haemorrhage; liver disease=cirrhosis; pregnancy; myelodysplasia=myelodysplastic syndrome=mds; reticulocytosis=haemolysis=haemolytic anaemia; gastrectomy; Crohn's; down syndrome; COPD=smoking; vegan diet=veganism; HIV; chemotherapy; co trimoxazole; tropical sprue; aplastic anaemia; metformin; methotrexate; coeliac; hyperglycaemia; sideroblastic anaemia; phenytoin
trimethoprim; azathioprine; hydroxycarbamide=hydroxyurea; zidovudine; cytarabine; mercaptopurine; Pearson syndrome; copper deficiency; fish tapeworm=diphyllobothrium; nitrous oxide; arsenic; bacterial overgrowth; pure red cell aplasia; cold agglutinins; sodium valproate; aml; myeloma
Fanconi anaemia; colchicine; Diamond Blackfan anaemia; phenobarbital; neonate; imatinib; fluorouracil; transcobalamin deficiency; thiamine responsive megaloblastic anaemia; hereditary stomatocytosis; lamivudine; Lesch Nyhan
sulfasalazine; pyrimethamine; capecitabine; sunitinib; primidone; dyskeratosis congenita; erythroleukaemia
Imerslund Grasbeck; orotic aciduria

Blood and cancer | Name an inherited bleeding or clotting disorder
haemophilia A=haemophilia=factor 8 deficiency=factor viii deficiency; haemophilia B=christmas disease=factor 9 deficiency=factor ix deficiency; factor V Leiden=factor 5 leiden; von Willebrand=von willebrand disease=vwd=vwf deficiency; protein S deficiency=protein s; protein C deficiency=protein c; antithrombin deficiency=antithrombin 3 deficiency=antithrombin iii deficiency=antithrombin; haemophilia C=factor 11 deficiency=factor xi deficiency=factor xi; prothrombin gene mutation=prothrombin g20210a=prothrombin mutation; Bernard Soulier; hereditary haemorrhagic telangiectasia=osler weber rendu=hht; Glanzmann's=glanzmanns thrombasthenia; Scott syndrome; factor 7 deficiency=factor vii deficiency; factor 13 deficiency=factor xiii deficiency
combined factor 5 and 8 deficiency; factor 2 deficiency=prothrombin deficiency; factor 12 deficiency=factor xii deficiency; factor 10 deficiency=factor x deficiency; factor 5 deficiency=factor v deficiency; platelet storage pool disease; grey platelet syndrome=gray platelet syndrome; Montreal platelet; Paris Trousseau; Quebec platelet disorder
vitamin k dependent clotting factor deficiency; thrombocytopenia absent radius; plasminogen activator inhibitor 1 deficiency; platelet type von Willebrand; Ehlers Danlos; Wiskott Aldrich; congenital amegakaryocytic thrombocytopenia
Chediak Higashi; Hermansky Pudlak; dysfibrinogenaemia; afibrinogenaemia
alpha 2 antiplasmin deficiency; May Hegglin

Blood and cancer | Name a tumour marker
CA 125=ca 125; PSA=prostate specific antigen; CA 19-9=ca 19 9; AFP=alpha fetoprotein; CEA=carcinoembryonic antigen; CA 15-3=ca 15 3; hCG=beta hcg=bhcg=human chorionic gonadotropin=human chorionic gonadotrophin; LDH=lactate dehydrogenase; paraprotein=m protein=bence jones protein=bence jones=free light chains; ER; PD L1; alkaline phosphatase=alp; beta 2 microglobulin=b2m; BRCA1; HER2; ferritin; catecholamines; calcitonin; gastrin; thyroglobulin; inhibin; S100=s100b; chromogranin A
Ki67; CA 27-29=ca 27 29; CA 72-4=ca 72 4; ca 242; insulin; circulating tumour cells; tartrate resistant acid phosphatase=acid phosphatase; 5-HIAA; bladder tumour antigen; inhibin B; SCC antigen; glypican 3; microsatellite instability; PLAP=placental alkaline phosphatase; CYFRA 21-1; DCP=pivka ii; pro gastrin releasing peptide=progrp
neuron specific enolase=nse; VMA=vanillylmandelic acid; vasoactive intestinal peptide; alk; bcr abl; prolactin; egfr; glucagon; kras; AMH; braf; HVA
jak2; ctdna; synaptophysin; pca3; mesothelin; CK19; metanephrines
NMP22; HE4

Blood and cancer | Name a cancer that can spread to bone
breast; prostate; lung; kidney=renal=renal cell=renal cell carcinoma=rcc; thyroid; cervical; pancreatic=pancreas; lymphoma; endometrial=uterine; ovary; myeloma; carcinoid=neuroendocrine; head and neck; non small cell lung; small cell lung; hepatocellular=liver=hcc; bladder; colorectal=colon=bowel; melanoma
follicular thyroid; testicular; oesophageal; mesothelioma; sarcoma; nasopharyngeal; cholangiocarcinoma; phaeochromocytoma; gastric=stomach; Merkel cell; germ cell; ovarian; salivary gland
adrenal; Ewing's sarcoma; squamous cell carcinoma; penile; adenoid cystic; laryngeal; neuroblastoma; retinoblastoma; Wilms; medulloblastoma
rhabdomyosarcoma; urothelial; leiomyosarcoma; thymoma; vulval; choriocarcinoma
uveal melanoma; paraganglioma

Blood and cancer | Name an abnormal red cell seen on a blood film
sickle cell=sickle=drepanocyte; spherocyte; target cell=target=codocyte; schistocyte=fragment=helmet cell=red cell fragments=fragmented red cell=fragments=schizocyte; Heinz body=heinz; rouleaux=rouleaux formation; teardrop=dacrocyte=dacryocyte; reticulocyte; microcyte; macrocyte; elliptocyte=ovalocyte; bite cell=bite; pencil cell; acanthocyte=spur cell=spur; burr cell=echinocyte=burr
Howell Jolly body=howell jolly; polychromatic cell=polychromasia; basophilic stippling; siderocyte; ghost cell; blister cell=blister; Cabot ring=cabot; haemoglobin C crystal; pincer cell; malaria parasite=parasitised red cell; nucleated red cell=nucleated=nrbc=nucleated red blood cell=normoblast
irregularly contracted cell; agglutinated red cells=agglutination; hypochromic cell; Pappenheimer body=pappenheimer; ring sideroblast; macro ovalocyte; keratocyte; stomatocyte
poikilocyte; anisocyte; pyropoikilocyte; microspherocyte; leptocyte
knizocyte; degmacyte

Blood and cancer | Name a tumour suppressor gene
BRCA1; p53=tp53; Rb=rb1=retinoblastoma gene=retinoblastoma; APC; BRCA2; PTEN; VHL=von hippel lindau; NF1=neurofibromin; WT1; CDH1=e cadherin; NF2=merlin; CDKN2A=p16=ink4a; MEN1=menin; MLH1; MSH2; TSC2; SMAD4; TSC1; max; pole; ATM; blm; PTCH1=patched=ptch; nbn; FH; DCC; sdhc; CDKN1B=p27; CDKN1A=p21; ext2; wrn
notch1; PALB2; PMS2; runx1; sufu; STK11=lkb1; ikzf1; keap1; fbxw7; tet2; arid1a; kmt2d; axin2; bmpr1a; sdha; MUTYH; SDHD; FLCN; SMARCB1; SDHB; CHEK2; BAP1; MSH6
cdkn2b; mlh3; msh3; tp73; tp63; prdm1; fat1; setd2; pbrm1; ext1; cyld; bard1; brip1; rad51d; rad51c; dicer1
tgfbr2; rassf1; dpc4; epcam; fancd2; ctcf; lats1; prkar1a; cdc73; cdkn1c
sdhaf2; wtx=amer1
? brca

Bones, joints, skin | Name a carpal, hand or wrist sign or test
Phalen's=reverse phalens=reverse phalen; Tinel's; trigger finger; clubbing; Finkelstein's; Heberden's nodes=heberden; Froment's; wrist drop; claw hand=ulnar claw; Allen's; mallet finger; nail pitting; Bouchard's nodes=bouchard; ulnar deviation=ulnar drift; Janeway lesions=janeway; splinter haemorrhages; Dupuytren's=dupuytrens contracture; koilonychia; grind test; ape hand; prayer; z thumb=z deformity; swan neck=swan neck deformity
Watson's=scaphoid shift test; benediction=hand of benediction; Flick; Durkan's=carpal compression test; Hoffmann's; thenar wasting; anatomical snuffbox tenderness; boutonniere=boutonniere deformity; palmar erythema; Wartenberg's; Gottron's papules; dactylitis; sclerodactyly; ok sign=kiloh nevin; piano key; opera glass hand
walker murdoch=wrist sign; Terry Thomas; Andre Thomas; Watson; scratch collapse; steinberg=thumb; lunotriquetral ballottement=reagan; Jeanne's; Bunnell Littler=intrinsic tightness; Osler's nodes; Kleinman shear; Haygarth's nodes
ulnocarpal stress=tfcc; Elson's; Bunnell; Egawa's; asterixis; Eichhoff's; Kanavel's
Linburg; Mannerfelt

Bones, joints, skin | Name a fracture with its own name
Colles'; Smith's; stress; Salter-Harris=salter harris 1=salter harris 2=salter harris 3=salter harris 4=salter harris 5; buckle=torus; Pott's; supracondylar; greenstick; march; burst; Bennett's; spiral; compression; Barton's; Weber; pathological; transverse; oblique; blowout; teardrop; insufficiency; comminuted; gamekeepers; avulsion; Galeazzi; Monteggia; Garden; Jones criteria=jones; Le Fort=le fort 1=le fort 2=le fort 3; Cotton; Hill-Sachs; Jefferson; shepherd; boxer's; Seymour; mallet; hangman's=hangman
Maisonneuve; Lisfranc; triplane; Segond; Dupuytren; Schatzker; open book; chance; Boot top; tongue type; corner; hockey stick; baseball finger=baseball; Buckle handle=bucket handle; Moore's; Runner's; Mason; dancer's; Barton reverse=reverse barton; butterfly; reverse Hill Sachs; toddler's; vertical shear; bumper; Holstein Lewis; chauffeur's=hutchinson; Hume; dashboard
tripod=zygomaticomaxillary complex; seatbelt; Wagstaffe=wagstaffe le fort; clay shoveler's; Kohler; Essex Lopresti; Reverse Segond; Bosworth; Reverse Bankart; Rolando's; snowboarder's; paratrooper's; Hoffa; Guerin; windswept; Kocher Lorenz; Gosselin; pilon; Pipkin; nightstick
Volkmann; Gartland; Hahn Steinthal; Bado; Plafond; Laugier; Bankart; Quervain; Chopart; Duverney; Malgaigne; Tillaux
Stieda; Cedell

Cancer and immune medicines | Name a drug used to treat rheumatoid arthritis
prednisolone=steroids=corticosteroids=prednisone; ibuprofen=nsaid=nsaids; methotrexate; infliximab=anti tnf=tnf inhibitor; aspirin; paracetamol; adalimumab=humira; hydroxychloroquine; etanercept; sulfasalazine=sulphasalazine; naproxen; rituximab; methylprednisolone; leflunomide; tocilizumab; tofacitinib=jak inhibitor; codeine; colchicine; ciclosporin=cyclosporine; indometacin=indomethacin; azathioprine
triamcinolone; betamethasone; celecoxib; mycophenolate; abatacept; secukinumab; baricitinib; certolizumab=certolizumab pegol; golimumab; GOLD=sodium aurothiomalate=auranofin; dexamethasone; hydrocortisone; cyclophosphamide; chloroquine
diclofenac; tacrolimus; minocycline; levamisole; meloxicam; penicillamine; anakinra; ketoprofen; piroxicam; sarilumab
sirukumab; bucillamine; etoricoxib; olokizumab; filgotinib; upadacitinib
iguratimod; peficitinib

Bones, joints, skin | Name a word for a skin lesion
papule; macule; vesicle=blister; nodule; pustule; scale; patch; crust; plaque; erosion; wheal=weal=hive; ulcer; atrophy; wart; gangrene; alopecia; urticaria; erythema; bulla; granuloma; tumour; boil=furuncle; scar; cyst
fissure; abscess; haematoma; callus; purpura; keloid; milium=milia; telangiectasia; excoriation; petechia; naevus; lichenification; tag=skin tag; horn; target lesion; vegetation; sclerosis; sinus
ecchymosis=bruise; comedone=comedo=blackhead=whitehead; burrow; spider naevus; freckle; carbuncle; striae; hyperpigmentation; papilloma; maceration; hyperkeratosis; hypopigmentation; gumma
erythroderma; angioma; eschar; lentigo; exanthem; tophus; xanthoma; livedo
umbilication; poikiloderma

Bones, joints, skin | Name a primary bone tumour, benign or malignant
Ewing's sarcoma=ewing sarcoma=ewings; osteosarcoma=osteogenic sarcoma=parosteal osteosarcoma; chondrosarcoma; osteochondroma=exostosis; giant cell tumour=osteoclastoma=giant cell=gct; myeloma=multiple myeloma=plasmacytoma; bone cyst=simple bone cyst=unicameral bone cyst; osteoid osteoma; enchondroma; lymphoma; fibrous dysplasia; angiosarcoma; chordoma; fibrosarcoma; osteoma; chondroblastoma; osteoblastoma
chondroma; aneurysmal bone cyst=abc; small cell osteosarcoma; clear cell chondrosarcoma; fibrous cortical defect; glomus tumour; undifferentiated pleomorphic sarcoma=malignant fibrous histiocytoma; benign fibrous histiocytoma; Langerhans cell histiocytosis=eosinophilic granuloma; mesenchymal chondrosarcoma; notochordal cell tumour=benign notochordal cell tumour; Erdheim Chester
periosteal osteosarcoma; haemangioma; liposarcoma; intraosseous lipoma; schwannoma; non ossifying fibroma; leiomyosarcoma; ameloblastoma; telangiectatic osteosarcoma
epithelioid haemangioendothelioma=haemangioendothelioma; periosteal chondroma; dedifferentiated chondrosarcoma; chondromyxoid fibroma; juxtacortical chondroma
desmoplastic fibroma; adamantinoma

Bones, joints, skin | Name a type of synovial joint
ball and socket; hinge=ginglymus; pivot=trochoid
saddle=sellar
plane=gliding=planar
condyloid=ellipsoid=condylar=ellipsoidal
bicondylar

Bones, joints, skin | Name a spondyloarthropathy or an HLA-B27 linked condition
ankylosing spondylitis=as=ank spond; reactive arthritis=reiters=reactive; psoriatic arthritis=psoriatic=psoriatic arthropathy; enteropathic arthritis=ibd arthritis=enteropathic; anterior uveitis=uveitis=iritis=acute anterior uveitis; inflammatory bowel disease=crohns=ulcerative colitis; psoriasis
juvenile spondyloarthritis=enthesitis related arthritis; peripheral spondyloarthritis; axial spondyloarthritis=non radiographic axial spondyloarthritis=axial spondyloarthropathy; undifferentiated spondyloarthritis
sacroiliitis; enthesitis; aortic regurgitation
juvenile ankylosing spondylitis; dactylitis
SAPHO syndrome=sapho; aortitis

Heart and blood medicines | Name a calcium channel blocker
amlodipine; verapamil; nifedipine; diltiazem; nimodipine; felodipine; clevidipine; lacidipine; lercanidipine; nicardipine; nitrendipine; nisoldipine; isradipine
etripamil; gallopamil; mibefradil; levamlodipine; nilvadipine; benidipine; manidipine; cilnidipine
cinnarizine; perhexiline; fendiline; bepridil; efonidipine; azelnidipine
lidoflazine; ziconotide; flunarizine
aranidipine; barnidipine

Brain and pain medicines | Name a tricyclic antidepressant
amitriptyline; imipramine; clomipramine; nortriptyline; doxepin; dosulepin=dothiepin; lofepramine; desipramine; trimipramine
amoxapine; imipramine oxide; melitracen; dibenzepin; butriptyline; protriptyline
amineptine; iprindole; opipramol; maprotiline
amitriptylinoxide; dimetacrine
quinupramine; noxiptiline

Infection medicines | Name a macrolide antibiotic
erythromycin; azithromycin; clarithromycin; roxithromycin; telithromycin; fidaxomicin; josamycin; spiramycin; tylosin
solithromycin; dirithromycin; troleandomycin; oleandomycin; midecamycin
carbomycin; cethromycin; miocamycin; rokitamycin
nafithromycin; kitasamycin=leucomycin
carrimycin; flurithromycin

Infection medicines | Name an aminoglycoside
gentamicin; streptomycin; neomycin; amikacin; tobramycin; kanamycin; paromomycin; netilmicin; plazomicin
hygromycin b; dibekacin; arbekacin; sisomicin; framycetin=soframycin
apramycin; bekanamycin; ribostamycin; isepamicin
micronomicin; etimicin
verdamicin; astromicin

Infection medicines | Name a fluoroquinolone
ciprofloxacin; levofloxacin; moxifloxacin; ofloxacin; norfloxacin; gatifloxacin; delafloxacin; gemifloxacin; trovafloxacin; enoxacin; pefloxacin; lomefloxacin; sparfloxacin
finafloxacin; garenoxacin; fleroxacin; besifloxacin; prulifloxacin; sitafloxacin; temafloxacin; grepafloxacin
nemonoxacin; clinafloxacin; antofloxacin; balofloxacin; nadifloxacin; tosufloxacin
levonadifloxacin; ozenoxacin; lascufloxacin; zabofloxacin
rufloxacin; pazufloxacin

Infection medicines | Name a tetracycline-class antibiotic
tetracycline; doxycycline; minocycline; lymecycline; oxytetracycline; tigecycline
sarecycline; omadacycline; eravacycline; demeclocycline
rolitetracycline; metacycline=methacycline; chlortetracycline
meclocycline; clomocycline
penimepicycline; guamecycline

Hormone, gut and lung medicines | Name a proton pump inhibitor
omeprazole; lansoprazole; pantoprazole; esomeprazole
rabeprazole; s pantoprazole
ilaprazole; dexlansoprazole
tenatoprazole; dexrabeprazole
leminoprazole; azeloprazole

Heart and blood medicines | Name an antiplatelet drug
aspirin; clopidogrel; ticagrelor; prasugrel; dipyridamole; ticlopidine; cangrelor; eptifibatide; abciximab; tirofiban; carbasalate calcium
cilostazol; indobufen; triflusal; iloprost; epoprostenol; vorapaxar
sarpogrelate; beraprost; treprostinil; selexipag
aloxiprin; anagrelide
picotamide; ditazole

Brain and pain medicines | Name a general anaesthetic agent
ketamine; propofol; nitrous oxide; thiopental=thiopentone; sevoflurane; etomidate; isoflurane; halothane; desflurane; ether=diethyl ether; chloroform; midazolam
remimazolam; methohexital=methohexitone; enflurane; vinyl ether; xenon; pentobarbital; sodium oxybate; trichloroethylene
cyclopropane; dexmedetomidine; methoxyflurane; hexobarbital; alfaxalone; esketamine
propoxate; ciprofol=cipepofol; fospropofol
eltanolone; propanidid

Brain and pain medicines | Name a local anaesthetic
lidocaine=lignocaine; cocaine; bupivacaine; benzocaine; prilocaine; ropivacaine; levobupivacaine; procaine; mepivacaine; tetracaine=amethocaine
articaine; ethyl chloride; phenol; tetrodotoxin; proxymetacaine=proparacaine; etidocaine; chloroprocaine
oxetacaine; pramocaine=pramoxine; dyclonine; cinchocaine=dibucaine; oxybuprocaine=benoxinate
piperocaine; propoxycaine; butamben
amylocaine; tolycaine

Brain and pain medicines | Name a neuromuscular blocking drug
suxamethonium=succinylcholine; rocuronium; vecuronium; atracurium; pancuronium; cisatracurium; tubocurarine=curare; mivacurium; botulinum toxin=botox
rapacuronium; alcuronium; pipecuronium; doxacurium; gallamine
hexafluronium; decamethonium; metocurine
dimethyltubocurarine; gantacurium
laudexium; fazadinium

Heart and blood medicines | Name an inotrope or vasopressor
adrenaline=epinephrine; noradrenaline=norepinephrine; dopamine; vasopressin; dobutamine; ephedrine; digoxin; phenylephrine; milrinone; metaraminol; angiotensin II=angiotensin 2=angiotensin ii; calcium chloride=calcium gluconate=calcium; glucagon; isoprenaline=isoproterenol; midodrine
hydroxocobalamin; terlipressin; enoximone; levosimendan; methylene blue; theophylline=aminophylline; synephrine; octopamine; digitoxin; dopexamine
olprinone; mephentermine; selepressin; omecamtiv mecarbil=omecamtiv; methoxamine; amrinone=inamrinone; droxidopa
xamoterol; cafedrine; norfenefrine; etilefrine
centhaquine; istaroxime

Hormone, gut and lung medicines | Name an antihistamine
diphenhydramine; loratadine; cetirizine; promethazine; fexofenadine; chlorphenamine=chlorpheniramine; cimetidine; ranitidine; hydroxyzine; famotidine; desloratadine; cyclizine; levocetirizine; doxylamine; cyproheptadine; azelastine; nizatidine; alimemazine=trimeprazine; rupatadine; bilastine; acrivastine; ketotifen; cinnarizine; meclozine=meclizine; dimenhydrinate
tripelennamine; mequitazine; azatadine; emedastine; mepyramine; carbinoxamine; dexchlorpheniramine; buclizine; triprolidine; astemizole; terfenadine; pheniramine; brompheniramine; ebastine; olopatadine; mizolastine; clemastine
thenalidine; diphenylpyraline; dexbrompheniramine; alcaftadine; bepotastine; phenindamine; oxatomide; chlorcyclizine; lafutidine; roxatidine; dimetindene=dimethindene; levocabastine
niperotidine; pyrrobutamine; clocinizine; quifenadine; pimethixene; deptropine; mebhydrolin
antazoline; epinastine

Hormone, gut and lung medicines | Name a corticosteroid
dexamethasone=dex; hydrocortisone=cortisol; prednisolone=pred; prednisone; methylprednisolone=solumedrol=methylpred; betamethasone; cortisone; triamcinolone; fluticasone; budesonide; mometasone; fludrocortisone; beclometasone=beclomethasone; clobetasol; fluocinolone; flunisolide; clobetasone; ciclesonide; deflazacort
aldosterone; corticosterone; desoximetasone; prednicarbate; halobetasol=ulobetasol; vamorolone; difluprednate; diflucortolone; fluorometholone; loteprednol; alclometasone; halcinonide; desonide; fluocinonide
desoxycortone=deoxycorticosterone; prednylidene; cloprednol; tixocortol; fluclorolone; fluocortolone; fluprednidene; meprednisone; amcinonide; paramethasone
flumetasone; medrysone; halometasone; diflorasone; clocortolone; formocortal
fludroxycortide=flurandrenolide; rimexolone

Cancer and immune medicines | Name an immunosuppressant used after transplant
tacrolimus=fk506=calcineurin inhibitor; ciclosporin=cyclosporine; prednisolone=prednisone=steroids=corticosteroids; mycophenolate=mycophenolate mofetil=mycophenolic acid; azathioprine=aza; sirolimus; basiliximab; antithymocyte globulin=atg=thymoglobulin; dexamethasone
hydrocortisone; methylprednisolone; everolimus; leflunomide; belatacept
methotrexate; cyclophosphamide; rituximab; alemtuzumab
daclizumab; voclosporin
imlifidase; muromonab=okt3

Safety and practice | Name a drug that inhibits or induces CYP450 enzymes
erythromycin; clarithromycin; rifampicin=rifampin; ciprofloxacin; phenytoin; carbamazepine; ketoconazole; fluconazole; St John's wort=saint johns wort; grapefruit juice=grapefruit; sodium valproate=valproate; phenobarbital=phenobarbitone; amiodarone; omeprazole; isoniazid; itraconazole; ritonavir; cimetidine; alcohol; tobacco smoke=smoking=tobacco=cigarettes; co trimoxazole=sulfamethoxazole=bactrim; SSRIs; barbiturates; modafinil
fluoxetine; sertraline; metronidazole; bupropion; paroxetine; verapamil; trimethoprim; diltiazem; macrolides; fluvoxamine; griseofulvin; voriconazole; esomeprazole; azoles; dexamethasone; chloramphenicol; clopidogrel
allopurinol; disulfiram; topiramate; duloxetine; quinidine; efavirenz; nevirapine; terbinafine; enzalutamide; oxcarbazepine; primidone; gemfibrozil
rifabutin; posaconazole; bosentan; apalutamide; ticlopidine; aprepitant; cobicistat
mitotane; telithromycin

Brain and pain medicines | Name a drug for migraine, acute or preventive
aspirin; ibuprofen=nsaids=nsaid; paracetamol=acetaminophen; sumatriptan=triptan=triptans; propranolol=beta blocker=beta blockers; amitriptyline; topiramate; caffeine; steroids=prednisolone; botulinum toxin=botox; sodium valproate=valproate; codeine; naproxen; metoclopramide; ergotamine; candesartan; rizatriptan; zolmitriptan; diclofenac potassium; erenumab=cgrp inhibitor=cgrp antagonist; gabapentin; tolfenamic acid; verapamil; indometacin=indomethacin; chlorpromazine; lamotrigine; metoprolol; atenolol
domperidone; ondansetron; nortriptyline; bisoprolol; ketorolac; cyproheptadine; pizotifen; flunarizine; almotriptan; frovatriptan; eletriptan; naratriptan; rimegepant; galcanezumab; fremanezumab; magnesium; melatonin; dexamethasone; riboflavin; clonidine
coenzyme q10; diclofenac; venlafaxine; lisinopril; celecoxib; duloxetine; feverfew; timolol; levetiracetam; prochlorperazine; nadolol; telmisartan; droperidol; ketoprofen; eptinezumab
zonisamide; isometheptene; ergometrine; methysergide; dihydroergotamine; lasmiditan; zavegepant; ubrogepant; atogepant
donitriptan; avitriptan

Safety and practice | Name a drug that can cause gynaecomastia
spironolactone; digoxin; cimetidine; oestrogen=estradiol; anabolic steroids; finasteride; ketoconazole; bicalutamide; cannabis=marijuana; methadone=opioids=heroin; goserelin=gnrh analogue=gnrh agonist=leuprorelin=leuprolide=zoladex; diazepam; phenytoin
omeprazole; risperidone; chlorpromazine; amlodipine; ranitidine; metoclopramide; domperidone; dutasteride; tricyclics
flutamide; alcohol; haloperidol=antipsychotics; cyproterone=cyproterone acetate; metronidazole; amiodarone
isoniazid; verapamil; nifedipine; methyldopa
efavirenz; hCG

Cancer and immune medicines | Name a cytotoxic chemotherapy drug
methotrexate; cisplatin; doxorubicin; fluorouracil=5 fluorouracil=5fu; vincristine=oncovin=vinca alkaloid; paclitaxel; cyclophosphamide; carboplatin=carbo; docetaxel=taxotere; gemcitabine; etoposide; bleomycin; cytarabine; vinblastine; oxaliplatin; capecitabine; mercaptopurine; mitomycin=mitomycin c; irinotecan; hydroxycarbamide=hydroxyurea; melphalan; temozolomide; ifosfamide; dacarbazine; pemetrexed; chlorambucil; daunorubicin; fludarabine; lomustine; busulfan; vinorelbine; epirubicin; topotecan
azacitidine; carmustine; dactinomycin=actinomycin d; asparaginase=pegaspargase=l asparaginase; arsenic trioxide; bortezomib; mitoxantrone; tioguanine=thioguanine; decitabine; ixabepilone; pralatrexate; chlormethine=mechlorethamine; vindesine; raltitrexed; thiotepa; trabectedin; streptozocin; procarbazine; clofarabine; nelarabine; eribulin; cabazitaxel; idarubicin; bendamustine; cladribine
carmofur; pipobroman; mitobronitol; semustine; fotemustine; nimustine; floxuridine; trifluridine; tegafur; estramustine; aclarubicin; pixantrone; valrubicin; amsacrine; nedaplatin; vinflunine; altretamine; pentostatin
aminopterin; belotecan; troxacitabine; uramustine; ranimustine; zorubicin; lobaplatin; satraplatin; plicamycin; lurbinectedin; omacetaxine
treosulfan; teniposide

Infection medicines | Name an antiviral that isn't for HIV
aciclovir=acyclovir; oseltamivir=tamiflu; ribavirin; valaciclovir=valacyclovir; ganciclovir; remdesivir; sofosbuvir=harvoni=epclusa; zanamivir; famciclovir; foscarnet; entecavir; valganciclovir; interferon=interferon alfa=interferon alpha=peginterferon=pegylated interferon; tenofovir; amantadine; lamivudine; cidofovir; adefovir; letermovir; peramivir; baloxavir=baloxavir marboxil; nirmatrelvir=paxlovid; molnupiravir; imiquimod; rimantadine; inosine pranobex
grazoprevir; umifenovir; vidarabine; brincidofovir; telbivudine; bulevirtide; pibrentasvir; glecaprevir; simeprevir; trifluridine; maribavir; favipiravir; penciclovir; tecovirimat; telaprevir; boceprevir; daclatasvir; velpatasvir; ledipasvir
ombitasvir; narlaprevir; sorivudine; brivudine; pocapavir; amenamevir; pritelivir; voxilaprevir; ensitrelvir; laninamivir; pleconaril; dasabuvir; elbasvir
enisamium; moroxydine; podophyllotoxin; fomivirsen; asunaprevir; besifovir; clevudine; paritaprevir
docosanol; idoxuridine

Microbiology | Name an organism that can cause meningitis
streptococcus pneumoniae=pneumococcus; neisseria meningitidis=meningococcus=neisseria; group B streptococcus=group b strep=streptococcus agalactiae=gbs; listeria=listeria monocytogenes; haemophilus influenzae=hib=haemophilus=haemophilus influenzae b=haemophilus influenzae type b; herpes simplex=hsv=hsv 2; E. coli=escherichia coli; tuberculosis=mycobacterium tuberculosis=tb; enterovirus; cryptococcus=cryptococcus neoformans; coxsackievirus=coxsackie=coxsackie b; Epstein-Barr; measles; poliovirus=polio; treponema pallidum=syphilis; candida; mumps; staphylococcus aureus; varicella zoster=vzv; klebsiella; cytomegalovirus; toxoplasma; borrelia burgdorferi=borrelia; echovirus; histoplasma; HIV; West Nile virus; Japanese encephalitis virus
St Louis encephalitis virus; influenza; tick borne encephalitis virus; Toscana virus; salmonella; proteus; pseudomonas aeruginosa=pseudomonas; streptococcus suis; aspergillus; rubella; mycoplasma pneumoniae; adenovirus; bacillus anthracis; streptococcus pyogenes; staphylococcus epidermidis; streptococcus viridans; enterococcus; acinetobacter; brucella; rickettsia
bartonella; enterobacter; cysticercus=taenia solium; leptospira; serratia; naegleria fowleri=naegleria; acanthamoeba; pasteurella; trichinella; citrobacter; nocardia; coccidioides=coccidioides immitis; toxocara; lymphocytic choriomeningitis virus=lcmv; coxiella
baylisascaris; elizabethkingia; capnocytophaga; cutibacterium; sporothrix; blastomyces; HHV6; parechovirus; angiostrongylus=angiostrongylus cantonensis
balamuthia; gnathostoma

Microbiology | Name a cause of infective gastroenteritis
E. coli=escherichia coli=e coli o157=etec=ehec=enterotoxigenic e coli; norovirus=noro=norwalk virus=winter vomiting bug; salmonella; rotavirus=rota; campylobacter=campylobacter jejuni; clostridioides difficile=clostridium difficile=c difficile=c diff; HIV; tuberculosis; cholera=vibrio cholerae=vibrio; typhoid=salmonella typhi; staphylococcus aureus; giardia=giardia lamblia=giardiasis=giardia intestinalis=giardia duodenalis; shigella=shigellosis; listeria; clostridium perfringens=clostridium; bacillus cereus; entamoeba histolytica=entamoeba=amoebiasis=amoebic dysentery=amoeba; adenovirus; yersinia=yersinia enterocolitica; cryptosporidium=cryptosporidiosis; coronavirus=sars cov 2=covid
aichi virus; anthrax; campylobacter fetus; tapeworm; helicobacter; hookworm; cytomegalovirus; enterovirus; vibrio vulnificus; schistosoma; balantidium=balantidium coli; vibrio parahaemolyticus; ascaris; aeromonas; strongyloides
trichinella; microsporidia; trichuris; paratyphoid; cyclospora=cyclospora cayetanensis; capillaria; anisakis; klebsiella oxytoca; plesiomonas; sapovirus; astrovirus
bocavirus; arcobacter; edwardsiella; tropheryma whipplei; blastocystis; cystoisospora=isospora
dientamoeba; torovirus

Microbiology | Name a disease that a vaccine can prevent
rubella=german measles; measles=mmr; mumps; whooping cough=pertussis; polio=poliomyelitis; shingles=herpes zoster=zoster; chickenpox=varicella; meningococcal disease=meningitis=meningococcus=men b=meningitis b; influenza=flu; tetanus; diphtheria; rotavirus; gonorrhoea; hepatitis B; pneumococcal disease=pneumococcus=pneumonia; tuberculosis=tb; malaria; hepatitis A; anthrax
haemophilus influenzae b=hib=haemophilus influenzae; mpox=monkeypox; hand foot and mouth; COVID-19=covid; hepatocellular carcinoma=liver cancer; yellow fever; hepatitis E; Q fever; bird flu=avian influenza; HPV=human papillomavirus=cervical cancer; plague; Japanese encephalitis; swine flu
Ebola; typhoid=typhoid fever; cholera; smallpox; rabies; tick borne encephalitis=tbe; dengue; congenital rubella syndrome; RSV=respiratory syncytial virus
botulism; adenovirus; chikungunya; leptospirosis; tularaemia; epiglottitis
argentine haemorrhagic fever; Kyasanur forest disease

Microbiology | Name a sexually transmitted infection or its organism
HIV; gonorrhoea=neisseria gonorrhoeae=clap=gonococcus; chlamydia=chlamydia trachomatis; HPV=genital warts=human papillomavirus=warts=condyloma=condylomata acuminata; genital herpes=herpes=herpes simplex=hsv=hsv2=herpes simplex virus 2; syphilis=treponema pallidum; hepatitis B; pubic lice=crabs=pthirus pubis=crab lice; trichomoniasis=trichomonas=trichomonas vaginalis=trich; hepatitis C; non gonococcal urethritis=non specific urethritis; scabies
cytomegalovirus; lymphogranuloma venereum=lgv; mycoplasma genitalium; chancroid=haemophilus ducreyi; hepatitis D; HTLV-1; Ebola; hepatitis A
Zika; giardia; shigella; mycoplasma hominis; molluscum contagiosum=molluscum
amoebiasis=entamoeba histolytica; ureaplasma=ureaplasma urealyticum; mpox=monkeypox
granuloma inguinale=donovanosis=klebsiella granulomatis; Kaposi sarcoma associated herpesvirus

Microbiology | Name a disease spread by mosquitoes
malaria; yellow fever; dengue=dengue fever; Zika=zika fever; West Nile=west nile fever; Japanese encephalitis; chikungunya=chikungunya fever; Ross river fever=ross river; Rift valley fever; lymphatic filariasis=filariasis=elephantiasis=wuchereria; Edge Hill; Murray valley encephalitis=murray valley; Cache valley; La Crosse encephalitis=la crosse; keystone virus; California encephalitis; St Louis encephalitis; blackwater fever; Jamestown canyon
O'nyong; Zika congenital syndrome; Israel turkey meningoencephalitis; snowshoe hare; barmah forest; Semliki Forest; Everglades; Venezuelan equine encephalitis; western equine encephalitis; eastern equine encephalitis=eee; dengue haemorrhagic fever; Rocio; tularaemia
Batai; mayaro; brugian filariasis; onyong nyong; Wesselsbron; dirofilariasis; oropouche; usutu; sindbis
Spondweni; Kunjin; Bunyamwera; Ilheus; Pogosta
Bwamba; Tahyna

Microbiology | Name a zoonosis
rabies; anthrax; toxoplasmosis=toxoplasma; Lyme=lyme disease; plague=bubonic plague; Ebola; salmonellosis=salmonella; leptospirosis=weils disease=leptospira; brucellosis=brucella=undulant fever; COVID-19=covid=sars cov 2=sars; cat scratch disease=bartonella=cat scratch fever=cat scratch; Q fever; avian influenza=bird flu=avian flu; E coli O157=e coli; psittacosis=parrot fever; swine flu=swine influenza; scabies; ringworm; campylobacter; giardiasis=giardia; hantavirus; hydatid=echinococcosis=echinococcus; cryptosporidiosis; West Nile=west nile virus; yellow fever; BSE=mad cow disease; African trypanosomiasis=sleeping sickness; Rocky mountain spotted fever; Japanese encephalitis; relapsing fever; bovine tuberculosis=mycobacterium bovis=bovine tb; tick borne encephalitis; Lassa=lassa fever; Crimean Congo haemorrhagic fever=cchf; MERS; streptococcus suis; Chagas=trypanosomiasis; orf; cutaneous larva migrans; leishmaniasis
schistosomiasis; Hendra; listeriosis; tularaemia; trichinosis=trichinellosis=trichinella; Nipah; glanders; mpox=monkeypox; ehrlichiosis; toxocariasis=toxocara; yersiniosis; taeniasis; foot and mouth; Newcastle disease; hepatitis E; seal finger; simian B virus=herpes b; rat bite fever; Rift valley fever; monkey malaria=knowlesi; scrub typhus; eastern equine encephalitis; Venezuelan equine encephalitis; australian bat lyssavirus; variant cjd=vcjd; murine typhus; bubonic; Marburg; cysticercosis=tapeworm
Omsk haemorrhagic fever; Hanta pulmonary syndrome; louping ill; Kyasanur forest disease; brucella canis; chlamydia abortus; vesicular stomatitis; mycobacterium marinum; vaccinia; cowpox; babesiosis; Junin; myiasis; anaplasmosis; melioidosis; cryptococcosis; lymphocytic choriomeningitis; sporotrichosis; anisakiasis; capnocytophaga; pasteurellosis
tanapox; microsporidiosis; tungiasis; bartonellosis; gnathostomiasis; baylisascariasis; rickettsialpox; Machupo; angiostrongyliasis; dirofilariasis; paragonimiasis; clonorchiasis; fascioliasis
dipylidiasis; erysipeloid

Microbiology | Name a DNA virus or family of DNA viruses
hepatitis B; human papillomavirus=hpv=papillomavirus=papillomaviridae=papilloma; herpes simplex=herpesvirus=herpesviridae=hsv=herpes=hsv 1=hsv 2; Epstein-Barr=ebv; smallpox=variola=poxvirus=poxviridae=pox; cytomegalovirus=cmv; varicella zoster=vzv=chickenpox; adenovirus=adenoviridae; parvovirus b19=parvovirus=parvoviridae; hepadnavirus=hepadnaviridae; BK virus=bk; JC virus=jc=polyomavirus=polyomaviridae; HHV6=human herpesvirus 6; HHV8=kshv; molluscum contagiosum=molluscum; mpox=monkeypox; asfarviridae=african swine fever; simian virus 40=sv40; adeno associated virus=aav
yaba monkey tumour virus; simian herpes B; lambda phage; KI polyomavirus; WU polyomavirus; torque teno virus=ttv=anellovirus; Merkel cell polyomavirus; orf; bacteriophage; vaccinia; cowpox; baculovirus; myxoma
trichodysplasia spinulosa polyomavirus; HHV6B; iridovirus; mimivirus; circovirus; papovaviridae; tanapox; HHV7; bocavirus
rabbitpox; camelpox; ectromelia; pseudorabies; pandoravirus; megavirus
pithovirus; medusavirus

Microbiology | Name a virus that can cause hepatitis
hepatitis B; hepatitis C; hepatitis A; hepatitis D=hepatitis delta; hepatitis E; Epstein-Barr=ebv; cytomegalovirus=cmv; yellow fever; herpes simplex=hsv; adenovirus; enterovirus; sars cov 2=covid 19=covid; west nile; hepatitis G=GB virus C; HIV; Rift Valley fever
Ebola; influenza; Crimean Congo; measles; Lassa=lassa fever; dengue; Zika; mumps; torque teno; Marburg; rubella
varicella zoster=vzv; chikungunya; parvovirus b19=parvovirus; hantavirus; coxsackievirus=coxsackie; lymphocytic choriomeningitis; echovirus
parechovirus; HHV8; HHV7; HHV6
reovirus; Junin

Microbiology | Name a stain or culture medium used in microbiology
Ziehl-Neelsen=acid fast=zn=afb=acid fast bacilli; Gram stain=gram; chocolate agar=chocolate; crystal violet; blood agar; methylene blue; nutrient agar=nutrient; MacConkey=macconkey agar; india ink; lowenstein jensen; Sabouraud=sabouraud agar; Giemsa; haematoxylin and eosin=h&e; blood culture; India; Congo red; Thayer Martin; congo; periodic acid Schiff=pas; peptone water; mannitol salt agar=mannitol salt=msa; charcoal agar; potassium hydroxide=koh; iodine; agar; methenamine silver=gomori=grocott=gms=silver; TCBS=thiosulfate citrate bile salts sucrose; tryptic soy agar=trypticase soy; eosin methylene blue=emb; eosin; thioglycolate broth; Warthin Starry; XLD=xylose lysine deoxycholate; auramine=auramine rhodamine; Wayson; nigrosin; safranin; CLED
New York City agar=ny agar=new york city; Martin Lewis; diamond's medium; Triple sugar iron=tsi; Robertson's cooked meat=cooked meat=robertsons; Wilson Blair; Albert; Wright; brain heart infusion; birdseed agar=niger seed; schaeffer fulton=malachite green; Fletcher's; Baird Parker; Columbia agar; Pike's; SS agar=salmonella shigella; Regan Lowe; toluidine blue; Simmons citrate; Mueller Hinton; urea agar=christensen; Steiner; buffered charcoal yeast extract=bcye; acridine orange; Loeffler's serum=loeffler; phenylethyl alcohol; Fontana Masson; calcofluor white=calcofluor
cornmeal agar; Leifson=dca; potato dextrose agar; selenite broth; Campy bap; DNase agar; chromogenic agar=chromagar; Novy macneal nicolle=nnn; Castaneda; lactophenol cotton blue; mannitol; Leishman; Von kossa; Middlebrook; mayer's mucicarmine; bile esculin=bile aesculin; Cetrimide agar; cystine tellurite; Neisser; Dieterle; trichrome
Hektoen enteric=hektoen; CCFA; Czapek; tellurite=hoyles; charcoal cefoperazone deoxycholate=ccda; Bordet Gengou; lugol; MGIT; EMJH; R2A; Tinsdale; mucicarmine; Kinyoun
Korthof; Skirrow

Anatomy | Name a muscle of the forearm
flexor carpi radialis; flexor carpi ulnaris; brachioradialis; extensor digitorum; extensor carpi radialis longus; pronator teres; palmaris longus; extensor carpi ulnaris; flexor pollicis longus
extensor carpi radialis brevis; flexor digitorum profundus; flexor digitorum superficialis; supinator; extensor pollicis brevis
abductor pollicis longus; extensor pollicis longus; pronator quadratus
extensor digiti minimi; extensor indicis
anconeus
? flexor digitorum; extensor carpi radialis

Anatomy | Name an intrinsic muscle of the hand
abductor pollicis brevis; lumbrical; adductor pollicis; flexor pollicis brevis; opponens pollicis
dorsal interossei=dorsal interosseous=interossei=interosseous=first dorsal interosseous; palmar interossei=palmar interosseous
flexor digiti minimi brevis=flexor digiti minimi; abductor digiti minimi
opponens digiti minimi
palmaris brevis
? opponens; thenar; interossei

Anatomy | Name a muscle of the lower leg
soleus; gastrocnemius; tibialis anterior; tibialis posterior; flexor hallucis longus; extensor hallucis longus
peroneus longus=fibularis longus; flexor digitorum longus; extensor digitorum longus
peroneus brevis=fibularis brevis; plantaris
popliteus
peroneus tertius=fibularis tertius
? peroneus; fibularis; peroneal

Anatomy | Name a muscle of the shoulder girdle or upper arm
biceps=biceps brachii; triceps=triceps brachii; deltoid; pectoralis major; latissimus dorsi=lat dorsi; trapezius; pectoralis minor; serratus anterior
supraspinatus; brachialis; infraspinatus; teres major; rhomboid major=rhomboid
teres minor; rhomboid minor; levator scapulae
subscapularis; coracobrachialis
subclavius
? pectoralis

Anatomy | Name a muscle of facial expression
orbicularis oris; orbicularis oculi; frontalis=occipitofrontalis; buccinator; platysma; zygomaticus major=zygomaticus; zygomaticus minor; mentalis; nasalis
corrugator supercilii=corrugator; levator anguli oris; depressor anguli oris; levator labii superioris; risorius
procerus; depressor labii inferioris; auricularis anterior=auricularis; auricularis posterior
depressor septi nasi=depressor septi; occipitalis
levator labii superioris alaeque nasi; auricularis superior

Anatomy | Name a muscle of mastication or one that opens the jaw
masseter; temporalis; medial pterygoid=internal pterygoid
lateral pterygoid=external pterygoid
digastric
mylohyoid
geniohyoid
? pterygoid

Anatomy | Name a muscle of respiration, main or accessory
external intercostal=intercostal; diaphragm; internal intercostal; rectus abdominis; sternocleidomastoid; internal oblique; external oblique; pectoralis major; scalene=anterior scalene=middle scalene=posterior scalene=scalenus anterior=scalenes=scalenus medius
trapezius; pectoralis minor; serratus anterior; innermost intercostal; latissimus dorsi
transversus abdominis; serratus posterior inferior; serratus posterior superior; erector spinae
subcostal; quadratus lumborum
levatores costarum; transversus thoracis
? intercostals

Anatomy | Name a structure in the cubital fossa
median nerve; brachial artery; biceps tendon=biceps=tendon of biceps=biceps brachii tendon; radial nerve; radial artery
ulnar artery; median cubital vein=antecubital vein=cubital vein; bicipital aponeurosis=lacertus fibrosus
deep radial nerve=posterior interosseous nerve; superficial radial nerve
inferior ulnar collateral artery
radial recurrent artery

Anatomy | Name a content of the femoral triangle
femoral nerve; femoral vein; femoral artery=common femoral artery=superficial femoral artery; inguinal lymph nodes=lymph nodes=deep inguinal lymph nodes=superficial inguinal lymph nodes=inguinal nodes=lymphatics=deep inguinal nodes; great saphenous vein=saphenous vein=long saphenous vein=gsv=greater saphenous vein; profunda femoris=deep femoral artery=profunda=deep artery of the thigh=deep artery of thigh
femoral canal; femoral sheath; lateral cutaneous nerve of the thigh=lateral femoral cutaneous nerve=lateral cutaneous nerve of thigh
saphenous nerve; lateral circumflex femoral artery
medial circumflex femoral artery; genitofemoral nerve
Cloquet's node=cloquet=node of cloquet; nerve to vastus medialis
? femoral

Anatomy | Name a deep or superficial vein of the leg
femoral=common femoral=superficial femoral; great saphenous=long saphenous=greater saphenous=gsv=lsv; small saphenous=short saphenous=lesser saphenous=ssv; popliteal; anterior tibial; posterior tibial; deep femoral=profunda femoris
peroneal=fibular; dorsal venous arch=dorsal arch; medial circumflex femoral; lateral circumflex femoral
perforating=perforator; gastrocnemius=sural
soleal
Giacomini
? saphenous; tibial

Anatomy | Name a foramen or opening in the skull
foramen magnum=magnum; optic canal=optic foramen; jugular foramen=jugular; foramen ovale; internal acoustic meatus=internal auditory meatus=internal auditory canal=iam=iac; superior orbital fissure=sof; foramen spinosum=spinosum; stylomastoid foramen=stylomastoid; foramen rotundum=rotundum; external acoustic meatus=external auditory meatus=external auditory canal=ear canal=eam; mental foramen; carotid canal; inferior orbital fissure
cribriform plate; hypoglossal canal; supraorbital foramen=supraorbital notch; infraorbital foramen; foramen lacerum=lacerum; pterygoid canal=vidian canal=vidian; condylar canal=condyloid canal; greater palatine foramen
lesser palatine foramen; parietal foramen; incisive foramen; mandibular foramen; mastoid foramen; foramen caecum=foramen cecum
anterior ethmoidal foramen; sphenopalatine foramen; petrotympanic fissure
foramen of Vesalius=sphenoidal emissary foramen; zygomaticofacial foramen
? ovale

Anatomy | Name a pharyngeal arch derivative that is a bone, cartilage or ligament
malleus=hammer; incus=anvil; stapes=stirrup; hyoid=greater horn of hyoid=lesser horn of hyoid; mandible; Meckel's cartilage=meckel; styloid process=styloid; thyroid cartilage; maxilla
cricoid cartilage; temporal; Reichert's cartilage=reichert; arytenoid cartilage; zygomatic
sphenomandibular ligament; stylohyoid ligament; cuneiform cartilage; palatine
corniculate cartilage; vomer
anterior ligament of malleus; squamous temporal

Neuro | Name a tract of the spinal cord
corticospinal=lateral corticospinal=anterior corticospinal=pyramidal=ventral corticospinal; spinothalamic=lateral spinothalamic=anterior spinothalamic; dorsal columns=dorsal column medial lemniscus=posterior columns=dcml=medial lemniscus; spinocerebellar=dorsal spinocerebellar=ventral spinocerebellar=posterior spinocerebellar=anterior spinocerebellar; fasciculus gracilis=gracile; fasciculus cuneatus=cuneate; medial longitudinal fasciculus=mlf; vestibulospinal=lateral vestibulospinal=medial vestibulospinal; reticulospinal; rubrospinal
corticobulbar; tectospinal; comma tract=interfascicular; Lissauer's=lissauer=dorsolateral fasciculus; rostral spinocerebellar; fasciculus proprius=propriospinal
spino olivary; medullary reticulospinal; pontine reticulospinal; spinotectal=spinomesencephalic; cuneocerebellar
hypothalamospinal; spinohypothalamic; spinoreticular
interstitiospinal; olivospinal

Neuro | Name a primary brain or nervous system tumour
glioblastoma=glioblastoma multiforme=gbm; meningioma; glioma=low grade glioma=high grade glioma; medulloblastoma; astrocytoma; pituitary adenoma=pituitary neuroendocrine tumour=prolactinoma=pituitary tumour=macroadenoma; schwannoma=acoustic neuroma=vestibular schwannoma; neuroblastoma; ependymoma; oligodendroglioma; craniopharyngioma; primary CNS lymphoma=cns lymphoma=lymphoma=pcnsl; pineoblastoma=pineal tumour; optic glioma=optic nerve glioma; choroid plexus papilloma; retinoblastoma; teratoma; pilocytic astrocytoma; germinoma; ganglioglioma; neurofibroma; haemangioblastoma; germ cell tumour; yolk sac tumour
solitary fibrous tumour=haemangiopericytoma; malignant peripheral nerve sheath tumour=mpnst; subependymal giant cell astrocytoma=sega; colloid cyst; central neurocytoma=neurocytoma; primitive neuroectodermal tumour=pnet; diffuse midline glioma=dipg=diffuse intrinsic pontine glioma; brainstem glioma; choroid plexus carcinoma; papillary tumour of the pineal; embryonal carcinoma; dermoid cyst=dermoid; epidermoid cyst=epidermoid; pineal parenchymal tumour; embryonal tumour with multilayered rosettes; anaplastic astrocytoma; spindle cell oncocytoma
Lhermitte Duclos=dysplastic cerebellar gangliocytoma; choriocarcinoma; rosette forming glioneuronal tumour; polymorphous low grade neuroepithelial tumour; chordoma; paraganglioma; chordoid glioma; angiocentric glioma; papillary glioneuronal tumour; meningeal melanocytoma; pilomyxoid astrocytoma; pleomorphic xanthoastrocytoma; myxopapillary ependymoma
atypical teratoid rhabdoid tumour=atrt; dysembryoplastic neuroepithelial tumour=dnet; oligoastrocytoma; gliosarcoma; esthesioneuroblastoma; gangliocytoma; subependymoma; pineocytoma
pituicytoma; astroblastoma

Neuro | Name a cause of peripheral neuropathy
alcohol; diabetes; chemotherapy=chemo; vitamin B12 deficiency=b12 deficiency=b12; Guillain-Barre; lead poisoning=lead; cancer=malignancy; hepatitis B; hepatitis C; uraemia=renal failure=kidney failure; burns; HIV; trauma=compression; chronic kidney disease; hereditary=inherited; Charcot-Marie-Tooth; syphilis; sepsis; leprosy; amyloidosis=amyloid; hypothyroidism; idiopathic; statins; vasculitis; vincristine; Lyme=lyme disease; mercury; myeloma=paraproteinaemia=multiple myeloma; thiamine deficiency=beriberi=b1 deficiency; rheumatoid arthritis; nitrous oxide; vitamin b6 deficiency=pyridoxine deficiency; folate deficiency; porphyria=acute intermittent porphyria; coeliac; sarcoidosis; cisplatin; paclitaxel; metronidazole; phenytoin; amiodarone; isoniazid; CIDP=chronic inflammatory demyelinating polyneuropathy; paraneoplastic
linezolid; polyarteritis nodosa; nitrofurantoin; oxaliplatin; Sjogren's; critical illness polyneuropathy=critical illness; anti mag; POEMS=poems syndrome; mitochondrial disease; copper deficiency; HTLV-1; vitamin E deficiency; tick paralysis; bariatric surgery; carbon disulfide; ethylene oxide; arsenic; lupus=sle; vitamin b6 toxicity=pyridoxine toxicity; bacterial overgrowth; radiotherapy; zoster=shingles; niacin deficiency; whipple's; diphtheria; Tangier; CMV; giant axonal neuropathy; multifocal motor neuropathy; botulism; thalidomide; EGPA=churg strauss; Fabry's
thallium; transthyretin=ttr amyloidosis; colchicine; hexane; fluoroquinolones=ciprofloxacin; hereditary neuropathy with liability to pressure palsies=hnpp; chloroquine; levodopa; acrylamide; docetaxel; sensory ganglionopathy; organophosphates; tetrodotoxin; acromegaly; disulfiram; Krabbe's; infliximab; dapsone; pembrolizumab; bortezomib; vinblastine; ethambutol; hydralazine; ciguatera
adrenoleukodystrophy; metachromatic leukodystrophy; leflunomide; Friedreich's ataxia; MGUS; didanosine; stavudine; cryoglobulinaemia; Refsum's; Dejerine Sottas; brentuximab; zalcitabine; dronedarone; Waldenstrom's
triorthocresyl phosphate; ixabepilone

Neuro | Name a movement disorder or abnormal movement
tremor=essential tremor=resting tremor=benign essential tremor=intention tremor; Parkinson's=parkinsonism; chorea; Huntington's=huntingtons chorea; tic=tics; ataxia; dystonia; Tourette's; restless legs=restless leg syndrome=willis ekbom=rls; rigidity; spasticity; tardive dyskinesia=dyskinesia; myoclonus; akathisia; bradykinesia; athetosis; akinesia; hemiballismus=ballismus=hemiballism=ballism; Wilson's; multiple system atrophy=msa; progressive supranuclear palsy=psp; asterixis=flapping tremor; torticollis=cervical dystonia=spasmodic torticollis; oculogyric crisis; hemifacial spasm; blepharospasm
choreoathetosis; stiff person syndrome=stiff person=stiff man syndrome; mirror movements; functional movement disorder; rabbit syndrome; freezing; alien limb; writer's cramp; startle disease=hyperekplexia; periodic limb movements; musician's cramp; dementia with Lewy bodies=lewy body dementia; drug induced parkinsonism; episodic ataxia; palatal tremor=palatal myoclonus; vascular parkinsonism; benign hereditary chorea; orthostatic tremor; neuroleptic malignant syndrome
status dystonicus; dopa responsive dystonia=segawa; ataxia telangiectasia; Sydenham's chorea=sydenhams; corticobasal degeneration=corticobasal syndrome; spinocerebellar ataxia; catatonia; spasmodic dysphonia; pantothenate kinase associated neurodegeneration; Segawa's; superior oblique myokymia; Friedreich's ataxia; fasciculation; stereotypy
paroxysmal non kinesigenic dyskinesia; paroxysmal kinesigenic dyskinesia; opsoclonus myoclonus=opsoclonus; epilepsia partialis continua; neuroacanthocytosis; festination; myokymia; Meige's
myorhythmia; painful legs and moving toes

Neuro | Name a feature of cerebellar disease
intention tremor=tremor=action tremor; ataxia=limb ataxia=gait ataxia=unsteadiness=incoordination=loss of coordination=poor coordination; nystagmus; dysarthria=slurred speech=scanning speech=staccato speech; dysdiadochokinesis=dysdiadokinesis=dysdiadochokinesia=ddk; past pointing=dysmetria; wide based gait=broad based gait=ataxic gait=unsteady gait; hypotonia; falls; rebound=rebound phenomenon; heel shin ataxia=heel shin; vomiting; dizziness; pronator drift; diplopia; dyssynergia; head tilt
impaired check; explosive speech; decomposition of movement; square wave jerks; impaired smooth pursuit; Holmes tremor; impaired tandem gait; skew deviation; vertigo; postural instability; ocular flutter
cerebellar cognitive affective syndrome=schmahmann syndrome; downbeat nystagmus; pendular reflexes; cerebellar mutism; dysphagia; truncal ataxia; myoclonus; ataxic dysarthria
saccadic dysmetria; oscillopsia; hyporeflexia; opsoclonus; titubation
dyschronometria; macrographia

Neuro | Name a named reflex or neurological sign
Babinski=plantar=plantar response; Brudzinski's; Kernig's; pupillary light=light=pupillary; straight leg raise=lasegues=lasegue; knee jerk=patellar; Hoffman's=hoffmann; biceps; Gower's; triceps; Romberg's; Phalen's; clonus; supinator=brachioradialis; Lhermitte's; Tinel's; Battle sign=raccoon eyes=panda eyes; ankle jerk=achilles; sucking; blink; relative afferent pupillary defect=rapd=marcus gunn; gag; abdominal; Hoover's; rooting; Cushing's=cushing reflex; Horner's; corneal; Myerson's=glabellar tap=glabellar; Finkelstein's; palmar; Trendelenburg's; Dix Hallpike; decerebrate; decorticate; Uhthoff's; Battle's; doll eye=oculocephalic; Bell's phenomenon=bells; accommodation; jaw jerk; stepping
grasp=palmar grasp; clasp knife; anal wink=anocutaneous; asymmetric tonic neck=atnr; Holmes-Adie=adies pupil=adie; Moro; vestibulo ocular=vor; pronator drift; cremasteric; palmomental; hung up; Setting sun; Head impulse; Patrick's=faber; Gordon's; stretch; Stewart Holmes; Todd's; diving; Lid lag; Perez; Bing's; Parachute; Hutchinson's; Argyll Robertson=argyll robertson pupil; Collier's; swallowing; crossed extensor; Barre; snout; Harlequin
Landau; Bainbridge; Startle; Schaeffer; Neri; Oppenheim's; Fukuda; Cogan's; Hering Breuer; Westphal's; bowstring; Galant; nociceptive; Lichtman; Beevor's; Spurling's; Pourfour du petit; Froment's; Mendel Bekhterev; Chaddock; Amoss; Wartenberg's
Kernohan's; Bezold Jarisch; Tromner; trigeminocardiac; Woltman; Naffziger; Raimiste; Unterberger; Parinaud's; Tensilon; oculocardiac; Rossolimo; Kerandel's; bulbocavernosus
Mingazzini; Souques
? cushing

Neuro | Name a type, syndrome or cause of stroke
haemorrhagic=intracerebral haemorrhage=ich=intracerebral=hemorrhagic; ischaemic; lacunar=laci=lacs; cardioembolic=atrial fibrillation=af=embolic; partial anterior circulation=pacs=paci; total anterior circulation=tacs=taci; posterior circulation=pocs=poci; transient ischaemic attack=tia; subarachnoid haemorrhage=subarachnoid; thrombotic; small vessel disease=small vessel; large vessel disease=large vessel=atherosclerosis; locked in syndrome=locked in; middle cerebral artery=mca=middle cerebral; cocaine; spinal; anterior cerebral artery=anterior cerebral=aca; posterior cerebral artery=posterior cerebral=pca; hypertension; aneurysm; lateral medullary=wallenberg; carotid dissection; cerebral venous sinus thrombosis=cvst=venous sinus thrombosis; brainstem; cerebellar; subdural haematoma; endocarditis; cryptogenic; amaurosis fugax; border zone; internal capsule; sickle cell; basilar=top of the basilar; Weber's; Anton; watershed
vertebral dissection=vertebral artery dissection=arterial dissection; medial medullary=dejerine; perinatal; PICA; vasculitis; patent foramen ovale; arteriovenous malformation; pontine; Gerstmann; moyamoya; CADASIL; Wake up; pure motor; pure sensory; air embolism; Raymond; fat embolism; Claude's; superior cerebellar; giant cell arteritis; capsular warning syndrome; retinal; Marie Foix; cadasil 2=carasil; antiphospholipid syndrome; reversible cerebral vasoconstriction
anterior choroidal; clumsy hand dysarthria=dysarthria clumsy hand; intraventricular haemorrhage; Millard Gubler; Fabry's; atrial myxoma; Benedikt's; Sneddon's; amyloid angiopathy=cerebral amyloid angiopathy; Balint's; MELAS; fibromuscular dysplasia; Dejerine Roussy=thalamic; Percheron; thrombotic thrombocytopenic purpura; polycythaemia; vasospasm; recurrent artery of heubner; paramedian pontine
ataxic hemiparesis; hypoperfusion; Takayasu's; Susac's; AICA; opercular; homocystinuria; Babinski Nageotte; Nothnagel; Avellis; Foville
Opalski; Cestan Chenais

Heart and lungs | Name a cause of atrial fibrillation
alcohol=holiday heart=binge drinking; ischaemic heart disease=coronary artery disease=ihd=cad=coronary heart disease; hypertension; heart failure; mitral stenosis=valvular heart disease=valve disease; sepsis=infection; hyperthyroidism=thyrotoxicosis=graves; caffeine=coffee; cardiac surgery=surgery; COVID-19; smoking; chronic kidney disease; congenital heart disease; cocaine; obesity; pneumonia; steroids; electrolyte disturbance=electrolyte imbalance; anaemia; pulmonary embolism; gout; myocardial infarction; hypoxia; mitral regurgitation; endocarditis; hypercalcaemia; age=ageing=old age; stress; lung cancer; familial=genetic; diabetes; tall stature; lone=idiopathic
rheumatic heart disease=rheumatic fever; obstructive sleep apnoea=sleep apnoea; dehydration; atrial septal defect=asd; aortic stenosis; cardiomyopathy=hypertrophic cardiomyopathy=dilated cardiomyopathy; COPD; pleural effusion; myocarditis; pericarditis; theophylline; salbutamol; hypokalaemia; fish oil; endurance exercise=exercise; alcohol withdrawal; sick sinus syndrome=sick sinus; cannabis; carbon monoxide; long qt syndrome; pulmonary hypertension; lung resection; rheumatoid arthritis; muscular dystrophy
Wolff-Parkinson-White=wpw; Lyme; ventricular pacing; left atrial enlargement; hypothermia; psoriasis; amphetamines; adenosine; subarachnoid haemorrhage; electrocution; pneumothorax; Ebstein's anomaly; hyperglycaemia; digoxin; amyloidosis; sarcoidosis; tricuspid regurgitation; atrial myxoma=myxoma
constrictive pericarditis; haemochromatosis; bisphosphonates; patent ductus arteriosus; bronchiectasis; levothyroxine; Brugada; ibrutinib; hypomagnesaemia; dronedarone; phaeochromocytoma
oesophagectomy; ivabradine

Heart and lungs | Name a cause of a pleural effusion
heart failure=congestive cardiac failure=left ventricular failure=lvf; pneumonia=parapneumonic=parapneumonic effusion=infection; lung cancer=malignancy=cancer=metastases=breast cancer=metastatic cancer; cirrhosis=liver failure=hepatic hydrothorax; tuberculosis=tb; hypoalbuminaemia=low albumin; leukaemia; urinary obstruction; pulmonary embolism; nephrotic syndrome; myeloma; mesothelioma; renal failure=kidney failure=uraemia; cardiac surgery=coronary artery bypass=cabg; ovarian cancer; trauma=haemothorax; liver transplant; fluid overload; connective tissue disease; pulmonary fibrosis; rheumatoid arthritis; fungal=aspergillosis; dialysis; lymphoma; malnutrition; lupus=sle; protein losing enteropathy; aortic dissection; myocardial infarction; pancreatitis
hypothyroidism; pericarditis; empyema; subphrenic abscess; yellow nail; interleukin 2; trapped lung; gastric cancer; oesophageal cancer; familial Mediterranean fever; asbestos=benign asbestos effusion; pulmonary hypertension; central line misplacement; thoracic duct injury; parasitic=paragonimiasis; radiotherapy; oesophageal rupture=boerhaaves; superior vena cava obstruction=svc obstruction; peritoneal dialysis; endometriosis; mitral stenosis; Whipple's
ovarian hyperstimulation; methotrexate; Meigs'; amoebic liver abscess; amyloidosis; pancreatic pseudocyst; sarcoidosis; Dressler's; phenytoin; Castleman's; amiodarone; constrictive pericarditis; atelectasis; nitrofurantoin; hydatid; bromocriptine
hydralazine; dantrolene; granulomatosis with polyangiitis; Sjogren's; dasatinib; chylothorax; methysergide; EGPA; lymphangioleiomyomatosis; Waldenstrom's
urinothorax; pulmonary vein stenosis

Heart and lungs | Name a cause of pulmonary fibrosis
asbestosis=asbestos; idiopathic=idiopathic pulmonary fibrosis=ipf; amiodarone; rheumatoid arthritis=rheumatoid; silicosis=silica; methotrexate; sarcoidosis; radiotherapy=radiation; cocaine; pneumonia; connective tissue disease; tuberculosis; systemic sclerosis=scleroderma; ulcerative colitis; coeliac; hypersensitivity pneumonitis=extrinsic allergic alveolitis=eaa; bleomycin; nitrofurantoin; GOLD; pigeon fancier's lung=bird fanciers lung=pigeons=birds; smoking; coal worker's pneumoconiosis=coal dust=pneumoconiosis=coal; farmer's lung; hot tub lung; heroin; mixed connective tissue disease; inflammatory bowel disease; mould; aspiration=reflux=gord; lupus=sle; berylliosis=beryllium; ankylosing spondylitis; phenytoin; paraquat; polymyositis=dermatomyositis
sulfasalazine=sulphasalazine; Sjogren's; hard metal; COVID-19=covid; chronic heart failure; mustard gas; cheese worker's lung; oxygen; graft versus host disease; mushroom worker's lung; aluminium; Niemann Pick; Epstein-Barr; acute interstitial pneumonia; usual interstitial pneumonia; non specific interstitial pneumonia; igg4 related disease; familial; surfactant protein mutation; telomerase mutation; eosinophilic pneumonia; cadmium; tuberous sclerosis; lymphoid interstitial pneumonia; talc; ARDS
cryptogenic organising pneumonia; vasculitis; amyloidosis; neurofibromatosis; primary biliary cholangitis; antisynthetase syndrome; cyclophosphamide; maltworker's lung; rituximab; Gaucher's; histiocytosis=langerhans cell histiocytosis; infliximab; allergic bronchopulmonary aspergillosis=abpa; histoplasmosis; melphalan; mitomycin; bromocriptine; ergotamine; desquamative interstitial pneumonia
penicillamine; leflunomide; chlorambucil; busulfan; dyskeratosis congenita; bagassosis; siderosis; carmustine; dronedarone; methysergide; Hermansky Pudlak
tocainide; nilutamide

Heart and lungs | Name a cause of chest pain
myocardial infarction=heart attack=acute coronary syndrome=mi=acs; angina=unstable angina=stable angina=ischaemic heart disease; pulmonary embolism=pe; pneumonia; pneumothorax=tension pneumothorax; aortic dissection=dissection; reflux=gord=gerd=heartburn=acid reflux; pericarditis; stress; anxiety=panic attack=panic; breast cancer; muscle strain=musculoskeletal=msk; rib fracture=broken rib; trauma; sickle cell; asthma; tuberculosis; hepatitis; lymphoma; hiatus hernia; anaemia; shingles=herpes zoster; aortic aneurysm; cardiac tamponade=tamponade; atrial fibrillation; COPD; oesophageal spasm; arrhythmia; peptic ulcer; biliary colic; pleural effusion; gastritis; hyperthyroidism; mastitis; pleurisy; myocarditis; oesophagitis; costochondritis; lung cancer; sickle cell crisis=acute chest syndrome; cocaine
oesophageal cancer; coronary artery disease; lung abscess; chronic pancreatitis; Mallory-Weiss; vertebral fracture; oesophageal rupture=boerhaaves; aortic stenosis; mesothelioma; pancreatitis; svt=supraventricular tachycardia; fibromyalgia; cervical spondylosis=cervical radiculopathy; hypertrophic cardiomyopathy; cholecystitis=gallstones; Tietze's; subphrenic abscess; takotsubo; foreign body; syndrome X=microvascular angina; lung collapse; carbon monoxide; myocardial bridge; slipping rib; familial Mediterranean fever; hypertensive crisis; thoracic outlet syndrome; pulmonary hypertension; spontaneous coronary artery dissection=scad; precordial catch; anomalous coronary artery
pulmonary infarction; Marfan syndrome; Prinzmetal's=vasospastic angina=coronary spasm=coronary artery spasm; rib metastases; penetrating aortic ulcer; Kawasaki; bronchitis; nutcracker oesophagus; sternal fracture; SAPHO syndrome; amphetamines; coronary microvascular dysfunction; splenic rupture; intramural haematoma; mitral valve prolapse; coronary vasospasm; diabetic radiculopathy; sternoclavicular arthritis; sarcoidosis; splenic infarct; ankylosing spondylitis; Dressler's
eosinophilic oesophagitis; pneumonitis; fluorouracil; sumatriptan; achalasia; pectus excavatum; thymoma; Takayasu's; empyema; Mondor's; gynaecomastia; pneumomediastinum; syphilitic aortitis; mediastinitis
xiphodynia; bornholm=pleurodynia

Heart and lungs | Name a cause of a long QT interval
amiodarone; hypokalaemia; hypocalcaemia; Romano Ward=congenital long qt=long qt syndrome=congenital; haloperidol=antipsychotics=antipsychotic; erythromycin=macrolides=macrolide; sotalol; hypomagnesaemia; head injury; heart block; HIV; cocaine; diarrhoea; hypothermia; methadone; myocardial infarction=ischaemia; amitriptyline=tricyclics=tricyclic antidepressants=tca; quinine; citalopram=ssris=ssri; diuretics; bradycardia; clarithromycin; venlafaxine; tacrolimus; metoclopramide; ondansetron; flecainide; stroke; lithium; subarachnoid haemorrhage; fluoxetine; sertraline; ciprofloxacin; chloroquine; azithromycin; risperidone; ketoconazole; olanzapine; fluconazole; trazodone; chlorpromazine; hydroxychloroquine; quetiapine; domperidone; escitalopram; Jervell Lange Nielsen; quinidine; levofloxacin; voriconazole; moxifloxacin; liquid protein diet; timothy; starvation; triggered hypoglycaemia=hypoglycaemia; arsenic trioxide=arsenic; anorexia nervosa=anorexia; cirrhosis; oxytocin
encephalitis; hypothyroidism; mitral valve prolapse; Andersen Tawil; propofol; tamoxifen; hydrocodone; buprenorphine; caesium; diphenhydramine; myocarditis; bupropion; clozapine; paroxetine; itraconazole; organophosphates; mefloquine; imipramine; hydroxyzine; mirtazapine; clomipramine; loperamide; donepezil; doxepin; vardenafil; sevoflurane; efavirenz; hypopituitarism; octreotide; ofloxacin; oxaliplatin; atomoxetine; galantamine; thioridazine; procainamide; primaquine; sunitinib; crizotinib; norfloxacin; famotidine; saquinavir; pimozide; ziprasidone
tizanidine; paliperidone; terbutaline; vemurafenib; fingolimod; dexmedetomidine; lapatinib; roxithromycin; nilotinib; granisetron; takotsubo; papaverine; indapamide; ranolazine; cisapride; rilpivirine; droperidol; pentamidine; tetrabenazine; posaconazole; solifenacin; tolterodine; sulpiride; amisulpride; bedaquiline; ribociclib; vandetanib; ibutilide; disopyramide; dofetilide; terfenadine
bradyarrhythmia; lofexidine; iloperidone; asenapine; dolasetron; osimertinib; pasireotide; lefamulin; vernakalant; phaeochromocytoma; leuprorelin; delamanid; telithromycin; levomethadyl; sertindole; astemizole; bepridil; dronedarone; foscarnet
halofantrine; probucol

Heart and lungs | Name an ECG rhythm or conduction disorder
atrial fibrillation=af; sinus rhythm=normal sinus rhythm; ventricular tachycardia=vt; ventricular fibrillation=vf; complete heart block=third degree heart block=third degree av block=3rd degree heart block=3rd degree av block=chb; right bundle branch block=rbbb; left bundle branch block=lbbb; sinus bradycardia=sinus brady=bradycardia; atrial flutter=flutter; sinus tachycardia=sinus tachy=tachycardia; supraventricular tachycardia=svt; asystole; second degree heart block=second degree av block=2nd degree heart block=2nd degree av block; first degree heart block=first degree av block=1st degree heart block=1st degree av block; paced rhythm; Mobitz 1=wenckebach=mobitz i=mobitz type 1=mobitz type i; ectopic beats=ectopics=ventricular ectopic=pvc=pac=premature ventricular contraction=premature ventricular complex=ventricular ectopics=atrial ectopics; Wolff-Parkinson-White=wpw; Mobitz 2=mobitz ii=mobitz type 2=mobitz type ii; torsades de pointes=torsades=polymorphic vt=polymorphic ventricular tachycardia; ST elevation myocardial infarction=stemi; AVNRT; long QT=long qt syndrome; sick sinus syndrome=sick sinus=tachy brady syndrome; pulseless electrical activity=pea; junctional rhythm=junctional=junctional escape; ventricular flutter; atrial tachycardia
bifascicular block; trifascicular block; multifocal atrial tachycardia; left anterior hemiblock=left anterior fascicular block; agonal; Brugada; AVRT; bigeminy; R on T; high grade av block=advanced heart block; capture beat; sinoatrial block=sa block; fusion beat; ventricular escape=escape rhythm; short QT; sinus arrest=sinus pause; incomplete right bundle branch block; wandering atrial pacemaker=wandering pacemaker; av dissociation; premature atrial contraction=atrial ectopic
Ashman phenomenon; atrial standstill; sinus arrhythmia; ventricular standstill; inappropriate sinus tachycardia; accelerated junctional; pacemaker mediated tachycardia; right ventricular outflow tract tachycardia; early repolarisation; sinus node reentry tachycardia; bidirectional ventricular tachycardia; p mitrale; couplet; interatrial block
left posterior hemiblock=left posterior fascicular block; intraventricular conduction delay; idioventricular rhythm=accelerated idioventricular rhythm=aivr; fascicular tachycardia; Wellens; Lown Ganong Levine; catecholaminergic polymorphic ventricular tachycardia=cpvt; quadrigeminy; trigeminy
parasystole; permanent junctional reciprocating tachycardia
? heart block; bundle branch block; av block

Heart and lungs | Name a cardiomyopathy or a cause of dilated cardiomyopathy
alcohol=alcoholic; dilated; hypertrophic; viral myocarditis=myocarditis=coxsackievirus=viral=virus; ischaemic=ischaemic heart disease=coronary artery disease=myocardial infarction; restrictive; takotsubo=stress=broken heart syndrome=broken heart; COVID-19; hepatitis C; peripartum=pregnancy=postpartum; haemochromatosis=iron overload; obesity; doxorubicin=anthracyclines=chemotherapy=daunorubicin; amyloidosis=amyloid; idiopathic; arrhythmogenic right ventricular=arvc=arvd=arrhythmogenic; familial=genetic=titin; diabetes; HIV; cocaine; valvular heart disease=valvular; hypertension; tachycardia induced=tachycardiomyopathy; Duchenne's=muscular dystrophy; sepsis=septic; lupus; amphetamines=methamphetamine; thiamine deficiency=beriberi; hypothyroidism; hyperthyroidism=thyrotoxicosis; Chagas; sarcoidosis; trastuzumab=herceptin; lead poisoning; mercury; carbon monoxide; left ventricular non compaction=non compaction; vitamin d deficiency; growth hormone deficiency; glycogen storage disease=pompe
lithium; Noonan syndrome; influenza; sleep apnoea; Becker=becker muscular dystrophy; pulmonary hypertension; rheumatic fever; cobalt; giant cell myocarditis; selenium deficiency=keshan; mitochondrial; arsenic; giant cell arteritis; Lyme; anabolic steroids; radiotherapy; niacin deficiency; kawasaki; Cushing's; carnitine deficiency; septic cardiomyopathy; ketamine; Barth; lamin A mutation=lmna; limb girdle muscular dystrophy; interferon; diphtheria; titin mutation=ttn; Kearns Sayre
Fabry's; Emery Dreifuss; adenovirus; naxos; myotonic dystrophy; toxoplasmosis; scleroderma; Loeffler's; cyclophosphamide; ventricular ectopy; parvovirus b19; clozapine; bevacizumab; danon; imatinib; fluorouracil; acromegaly; hydroxychloroquine; coxsackie; uraemia; trichinosis
cirrhotic; endomyocardial fibrosis; antiretrovirals; hypocalcaemia; polymyositis; sunitinib; phenothiazines; Friedreich's ataxia; hypophosphataemia; mucopolysaccharidosis; Alstrom; HHV6; phaeochromocytoma
desminopathy; Carvajal

Physiology | Name a glucose, glycogen or carbohydrate pathway enzyme
amylase=salivary amylase=pancreatic amylase; hexokinase; glucokinase; phosphofructokinase=pfk=pfk 1=phosphofructokinase 1; glucose 6 phosphatase=g6pase; pyruvate kinase; lactate dehydrogenase=ldh; lactase; glucose 6 phosphate dehydrogenase=g6pd; glycogen synthase; pyruvate dehydrogenase=pdh; glycogen phosphorylase=phosphorylase; aldolase; sucrase; citrate synthase; succinate dehydrogenase; phosphorylase kinase; phosphoglycerate kinase; glyceraldehyde 3 phosphate dehydrogenase=gapdh; isocitrate dehydrogenase; pyruvate carboxylase; aldose reductase; fructose 1 6 bisphosphatase=fructose bisphosphatase=fbpase; enolase; glucoamylase
phosphoenolpyruvate carboxykinase=pepck; transketolase; maltase; phosphofructokinase 2; protein phosphatase 1; branching enzyme; acid maltase=acid alpha glucosidase=alpha glucosidase; 6 phosphogluconolactonase; glycerol 3 phosphate dehydrogenase; glycogen synthase kinase=gsk3; pyruvate dehydrogenase kinase; phosphoglucose isomerase=glucose 6 phosphate isomerase; galactose 1 phosphate uridyltransferase=galt; malate dehydrogenase; pyruvate dehydrogenase phosphatase; sorbitol dehydrogenase; alpha ketoglutarate dehydrogenase
ribose 5 phosphate isomerase; debranching enzyme; udp glucose pyrophosphorylase; succinyl CoA synthetase; udp galactose 4 epimerase; fructose 2 6 bisphosphatase; 6 phosphogluconate dehydrogenase; phosphoglycerate mutase; aconitase; fumarase; triose phosphate isomerase=triosephosphate isomerase; phosphoglucose mutase
bisphosphoglycerate mutase; trehalase; isomaltase; galactokinase; fructokinase; transaldolase; phosphoglucomutase
glycogenin; ribulose 5 phosphate epimerase

Physiology | Name a digestive enzyme
amylase=salivary amylase=pancreatic amylase=ptyalin; lipase=pancreatic lipase; pepsin; trypsin; lactase; peptidase=protease; chymotrypsin; sucrase; maltase; phospholipase=phospholipase a2; nuclease=ribonuclease=deoxyribonuclease=dnase=rnase; elastase; carboxypeptidase; enterokinase=enteropeptidase
gastricsin=pepsin c; gastric lipase; cholesterol esterase=cholesteryl esterase; bile salt activated lipase; lingual lipase; carboxyl ester lipase; sterol esterase; lysozyme; aminopeptidase; nucleotidase
chymosin=rennin; pepsinogen; trypsinogen; lactase phlorizin hydrolase; trehalase; isomaltase; dipeptidase
procarboxypeptidase; chymotrypsinogen; tripeptidase; dextrinase
mesotrypsin; nucleosidase

Physiology | Name a hormone involved in reproduction or pregnancy
testosterone=androgen; oestrogen=estradiol=oestradiol; progesterone=progestogen=progestin; hCG=human chorionic gonadotropin=beta hcg=bhcg=human chorionic gonadotrophin; FSH=follicle stimulating hormone; LH=luteinising hormone=luteinizing hormone; oxytocin; prolactin; dopamine; GnRH=gonadotropin releasing hormone; relaxin; inhibin; growth hormone; cortisol; prostaglandin=prostaglandin e2; anti mullerian hormone=amh; dihydrotestosterone=dht; thyroxine; human placental lactogen=hpl=placental lactogen; estriol=oestriol
activin; insulin like growth factor; insulin like factor 3=insl3; growth differentiation factor 9; placental growth factor; inhibin b; neurokinin b; 17 hydroxyprogesterone; placental growth hormone; parathyroid hormone related protein; melatonin; prostaglandin f2 alpha; CRH=corticotropin releasing hormone; dhea sulfate
gonadotropin inhibitory hormone; estrone sulfate; TSH; leptin; human menopausal gonadotropin; dhea; papp a; equine chorionic gonadotropin; estrone=oestrone; pregnenolone
androstenedione; dynorphin; inhibin a; allopregnanolone; kisspeptin; follistatin
estetrol=oestetrol; human chorionic thyrotropin

Physiology | Name a hormone or factor that changes calcium or bone
vitamin D=calcitriol=vit d=cholecalciferol; parathyroid hormone=pth; calcitonin; cortisol=glucocorticoids=steroids=corticosteroids; oestrogen=estradiol=oestradiol; growth hormone=gh; thyroxine=thyroid hormone=t4=t3; testosterone; fibroblast growth factor; PTHrP=parathyroid hormone related peptide; bisphosphonates; IGF1=insulin like growth factor 1; RANKL=rank ligand; FGF23=fibroblast growth factor 23; osteoprotegerin=opg; sclerostin; vitamin K; interleukin 1=il1; interleukin 4; interleukin 6=il6; m csf
vitamin a; interleukin 17; interleukin 11; insulin; calcium sensing receptor; platelet derived growth factor; TNF alpha=tumour necrosis factor alpha; magnesium; phosphate; cathepsin k; TGF beta; serotonin; fluoride; interferon gamma; bone morphogenetic protein=bmp
24 25 dihydroxyvitamin d; progesterone; prostaglandin e2=pge2; heparin; wnt; TSH; leptin; prolactin; FSH; dhea; GIP
activin; amylin; osteocalcin; klotho; glp2; phex
stanniocalcin; dkk1

Physiology | Name a cytokine
interleukin 1=il1=interleukin 1 beta=il 1b=il 1 beta=il 1a; interleukin 6=il6; TNF alpha=tnf=tumour necrosis factor=tumour necrosis factor alpha; interleukin 2=il2; interleukin 4=il4; interleukin 10=il10; interferon gamma=ifn gamma=ifn g=interferon g; interferon alpha=interferon=ifn alpha=interferon a; interleukin 5=il5; interleukin 8=il8=cxcl8; interferon beta=ifn beta=interferon b; interleukin 17=il17=il 17a; interleukin 12=il12; TGF beta=transforming growth factor beta; epidermal growth factor; fibroblast growth factor; interleukin 3=il3; interleukin 18=il18; interleukin 13=il13; G-CSF=gcsf=granulocyte colony stimulating factor; interleukin 23=il23; platelet derived growth factor=pdgf; GM-CSF=gmcsf=granulocyte macrophage colony stimulating factor; vascular endothelial growth factor=vegf; erythropoietin=epo; thrombopoietin; light; APRIL; cxcl10=ip 10; cxcl12=sdf 1; stem cell factor=scf; trail; mcp 1=ccl2; M-CSF=mcsf; interleukin 7=il7; interleukin 9=il9
interleukin 19=il19; interleukin 16=il16; interleukin 11=il11; interleukin 15=il15; interleukin 29; interleukin 28; interleukin 26=il26; interleukin 24=il24; interleukin 20=il20; interleukin 25=il25; interleukin 27=il27; interleukin 22=il22; interleukin 21=il21; interleukin 39; interleukin 38; interleukin 34=il34; interleukin 32=il32; interleukin 37=il37; interleukin 35=il35; interleukin 36=il36; interleukin 33=il33; interleukin 31=il31; interleukin 41; interleukin 40; IL-1 receptor antagonist=interleukin 1 receptor antagonist=il1ra; hepatocyte growth factor
mip 1 alpha=ccl3; tweak; interferon omega; leukaemia inhibitory factor=lif; bone morphogenetic protein; interferon kappa; fas ligand; interferon lambda; interferon epsilon; macrophage migration inhibitory factor; oncostatin M; lymphotoxin=lymphotoxin alpha; lymphotoxin beta; leptin; flt3 ligand; 4 1bb ligand; ciliary neurotrophic factor; cd40 ligand; adiponectin
BAFF; RANKL; gitr ligand; ox40 ligand; rantes=ccl5; osteopontin; hmgb1; TSLP=thymic stromal lymphopoietin; fractalkine=cx3cl1; cxcl1; eotaxin=ccl11
tl1a; cardiotrophin 1

Physiology | Name something that shifts the oxygen dissociation curve
temperature=fever=hypothermia=heat=temp; carbon dioxide=co2=bohr effect=pco2=hypercapnia=bohr shift=paco2; pH=acidosis=alkalosis=hydrogen ions=lactic acid=lactic acidosis=acidity=acid=protons; 2,3-BPG=2 3 dpg=bpg=dpg=bisphosphoglycerate=diphosphoglycerate; carbon monoxide=carboxyhaemoglobin=co; smoking; fetal haemoglobin=hbf; hyperventilation; hypoventilation; altitude=high altitude; exercise; sickle cell=hbs=haemoglobin s; anaemia; hypoxia
hyperthyroidism=thyroxine; methaemoglobin=methaemoglobinaemia; stored blood=blood transfusion; growth hormone; pregnancy; haemoglobin H; haemoglobin Kansas; atp; haemoglobin Bart=hb barts; anabolic steroids=androgens
haemoglobin Chesapeake; haemoglobin Hammersmith; pyruvate kinase deficiency; diabetic ketoacidosis; hexokinase deficiency; myoglobin; hypophosphataemia
bisphosphoglycerate mutase deficiency; mitapivat; sulfhaemoglobin; voxelotor
efaproxiral; haemoglobin Yakima

Physiology | Name a mineral or trace element the body needs
potassium=k; iron=fe; calcium=ca; sodium=na; iodine=iodide=i; magnesium=mg; zinc=zn; copper=cu; chloride=chlorine=cl
phosphorus=phosphate; selenium; chromium=cr; manganese=mn; sulfur=sulphur
cobalt; fluoride=fluorine; silicon
nickel; molybdenum
vanadium; boron

Physiology | Name an acute phase protein or marker of inflammation
CRP=c reactive protein; white cell count=white cells=wcc=wbc=white blood cell count=neutrophils=leucocytes=white blood cells=leucocytosis=neutrophil count; platelets=platelet count; ESR=erythrocyte sedimentation rate; fibrinogen; ferritin; complement=c3; serum amyloid A=saa; albumin; hepcidin; haptoglobin; thrombocytosis; procalcitonin; interleukin 6=il6; D-dimer; plasma viscosity; alpha 1 antitrypsin; transferrin; caeruloplasmin=ceruloplasmin; factor 8
factor b; iron; interleukin 1; copper; interleukin 8; vitamin A; zinc; tnf alpha; alpha 1 acid glycoprotein=orosomucoid; serum amyloid P; retinol binding protein; c1 inhibitor; c4; lipopolysaccharide binding protein
interleukin 1 receptor antagonist; pentraxin 3; von Willebrand factor; gc globulin; alpha 2 macroglobulin; plasminogen activator inhibitor 1=pai1; neutrophil lymphocyte ratio; alpha 1 antichymotrypsin; mannose binding lectin; plasminogen
lactoferrin; calprotectin=faecal calprotectin; myeloperoxidase; prealbumin=transthyretin; s100a8; haemopexin
fetuin; presepsin

Gut, kidney, glands | Name a cause of upper gastrointestinal bleeding
peptic ulcer=gastric ulcer=duodenal ulcer=stomach ulcer=pud=peptic ulcer disease=helicobacter pylori=h pylori=ulcer; varices=oesophageal varices=portal hypertension=cirrhosis=oesophageal varix=variceal bleed; Mallory-Weiss=mallory weiss tear=oesophageal tear; gastritis; oesophagitis; gastric cancer=stomach cancer; alcohol; oesophageal cancer; tuberculosis; steroids; leukaemia; NSAIDs=aspirin=nsaid=ibuprofen=naproxen; lymphoma; syphilis; haemophilia; thrombocytopenia; carcinoid; liver failure; duodenal cancer; hiatus hernia; von Willebrand; gastric polyp; anticoagulants=warfarin; gastric varices; SSRIs; disseminated intravascular coagulation; alendronic acid; angiodysplasia=avm=arteriovenous malformation
Dieulafoy=dieulafoy lesion; portal hypertensive gastropathy; duodenitis; GAVE=gastric antral vascular ectasia=watermelon stomach; foreign body; swallowed blood=epistaxis; Cameron lesion=cameron; pancreatic cancer; Cushing's ulcer=stress ulcer=curlings ulcer; potassium chloride; anastomotic ulcer=marginal ulcer; radiation gastritis; melanoma; GIST=gastrointestinal stromal tumour; caustic ingestion=corrosive ingestion; polycythaemia vera; pancreatitis; splenic artery aneurysm; herpes oesophagitis; Zollinger-Ellison; candida oesophagitis
vasculitis; Osler Weber Rendu=hereditary haemorrhagic telangiectasia=hht; amyloidosis; pancreatic pseudocyst; doxycycline; ehlers danlos; cytomegalovirus; percutaneous endoscopic gastrostomy; eosinophilic oesophagitis; duodenal diverticulum; sphincterotomy=ERCP; intussusception; uraemia; Boerhaave's; Crohn's
Kaposi's; ibrutinib; aortoenteric fistula=aorto enteric fistula; phlegmonous gastritis; haematobilia; Menetrier's; pseudoxanthoma elasticum; Behcet's; haemobilia
haemosuccus pancreaticus; blue rubber bleb naevus

Gut, kidney, glands | Name a cause of small bowel obstruction
adhesions=surgery=previous surgery=abdominal surgery; hernia=strangulated hernia=incarcerated hernia=inguinal hernia=femoral hernia=incisional hernia; cancer=tumour=malignancy=colorectal cancer=bowel cancer=colon cancer=metastases; Crohn's=ibd=inflammatory bowel disease; volvulus; foreign body; coeliac; stricture=crohns stricture; gallstone ileus; intussusception; internal hernia; tuberculosis; lymphoma; GIST; melanoma; carcinoid=neuroendocrine tumour; faecal impaction=constipation; radiation enteritis=radiotherapy; caecal cancer; appendicitis; polyp; diverticulitis; paralytic ileus=ileus; Meckel's diverticulum=meckels; bezoar; parastomal hernia; Hirschsprung's; malrotation
phytobezoar; swallowed drugs=body packing; ovarian cancer; gastric band; ladd's bands=congenital bands; ascaris=worms=roundworm; superior mesenteric artery syndrome=sma syndrome; pseudo obstruction; retained swab; distal intestinal obstruction syndrome=dios; capsule endoscopy; duplication cyst; intra abdominal abscess=abscess; annular pancreas; endometriosis; barium; pancreatitis; mesenteric cyst; haematoma; tapeworm
obturator hernia; ischaemic stricture; NSAID enteropathy=nsaid strictures; vasculitis; amyloidosis; scleroderma; schistosomiasis; atresia=duodenal atresia=jejunal atresia; angioedema; eosinophilic enteritis; peritoneal carcinomatosis; lipoma; meconium ileus; urachal remnant
necrotising enterocolitis; strongyloides; hamartoma; actinomycosis; Henoch Schonlein purpura; Peutz Jeghers; enterolith; desmoid; trichobezoar
sclerosing encapsulating peritonitis=abdominal cocoon; omphalomesenteric duct

Gut, kidney, glands | Name a cause of malabsorption
Crohn's=ibd=inflammatory bowel disease; cystic fibrosis; coeliac; short bowel=short bowel syndrome=short gut=bowel resection; chronic pancreatitis=pancreatic insufficiency; lactose intolerance=lactase deficiency; heart failure; alcohol; diabetes; pancreatic cancer; bariatric surgery=gastric bypass=gastrectomy; proton pump inhibitors; bacterial overgrowth=small intestinal bacterial overgrowth=sibo=small bowel bacterial overgrowth=blind loop; tropical sprue; pernicious anaemia; laxatives; metformin; methotrexate; hyperthyroidism; giardiasis=giardia; liver disease=cirrhosis; radiation enteritis=radiation; HIV enteropathy=hiv; tuberculosis; lymphoma; obstructive jaundice=biliary obstruction=cholestasis; ulcerative colitis; Whipple's; Zollinger-Ellison; primary biliary cholangitis=pbc; amyloidosis; orlistat; pancreatectomy
Pearson syndrome; graft versus host disease; protein energy malnutrition=kwashiorkor; cow's milk protein allergy; systemic sclerosis=scleroderma; Addison's; common variable immunodeficiency; fructose intolerance; IgA deficiency; congenital chloride diarrhoea; microscopic colitis; bile acid malabsorption=bile acid diarrhoea; carcinoid syndrome; soya protein intolerance; Cronkhite Canada; Johanson Blizzard; tropical enteropathy; refractory coeliac; fistula; mesenteric ischaemia; diphyllobothrium=tapeworm; chylomicron retention disease; autoimmune enteropathy; vasculitis
biliary atresia; eosinophilic gastroenteritis; ileal resection; Shwachman Diamond; glucose galactose malabsorption; colchicine; hookworm; microvillus inclusion disease; Wolman; constrictive pericarditis; collagenous sprue; neomycin; immunoproliferative small intestinal disease; lymphangiectasia=intestinal lymphangiectasia; mastocytosis; hypoparathyroidism; cryptosporidiosis; strongyloides
mycophenolate; IPEX; colestyramine=cholestyramine; amoebiasis; olmesartan; hypogammaglobulinaemia; sucrase isomaltase deficiency; somatostatinoma; acrodermatitis enteropathica; Hartnup; abetalipoproteinaemia
enterokinase deficiency; tufting enteropathy

Gut, kidney, glands | Name a cause of hypercalcaemia
malignancy=cancer=bone metastases=bone mets=breast cancer=metastases=lung cancer; primary hyperparathyroidism=hyperparathyroidism=parathyroid adenoma; vitamin D excess=vitamin d toxicity=vitamin d=vitamin d intoxication=hypervitaminosis d=vitamin d overdose; myeloma=multiple myeloma; sarcoidosis; HIV; tuberculosis; lithium; leukaemia; dehydration; tertiary hyperparathyroidism; thyrotoxicosis=hyperthyroidism; thiazides=thiazide diuretics=bendroflumethiazide; Crohn's; renal failure=kidney failure; milk alkali syndrome=milk alkali=calcium supplements=excess calcium; Addison's=adrenal insufficiency; granulomatous disease; squamous cell lung cancer=pthrp; lymphoma; parathyroid carcinoma; Paget's; immobilisation=immobility=immobilization; familial hypocalciuric hypercalcaemia=fhh=benign familial hypocalciuric hypercalcaemia; phaeochromocytoma; Williams=williams syndrome; kidney cancer
cat scratch disease; growth hormone; ovarian cancer; adult T cell leukaemia; vitamin A toxicity=vitamin a excess=vitamin a=hypervitaminosis a; kidney transplant; blue diaper syndrome; silicone granulomas=silicone injection; aluminium toxicity; manganese toxicity; parenteral nutrition=total parenteral nutrition; leprosy; Jansen's; Hodgkin lymphoma; subcutaneous fat necrosis; candida; acute adrenal insufficiency; denosumab withdrawal; Lipoid pneumonia
tamoxifen; parathyroid hyperplasia; idiopathic infantile hypercalcaemia; talc granulomatosis; rhabdomyolysis; theophylline; acromegaly; CYP24A1 mutation; histoplasmosis; granulomatosis with polyangiitis; coccidioidomycosis; cryptococcosis; MEN1; teriparatide
paraproteinaemia; dysgerminoma; calcipotriol; foscarnet; hypophosphatasia; MEN2A; berylliosis; vipoma
metaphyseal chondrodysplasia; abaloparatide

Gut, kidney, glands | Name a cause of hyperkalaemia
acute kidney injury=renal failure=kidney failure=chronic kidney disease=kidney disease; ACE inhibitors=ramipril; spironolactone; potassium supplements=potassium=bananas=diet; Addison's=adrenal insufficiency=hypoaldosteronism=adrenal failure=adrenal crisis; acidosis=diabetic ketoacidosis=metabolic acidosis=dka; haemolysis=haemolysed sample; rhabdomyolysis=rhabdo; heart failure; crush injury=trauma=compartment syndrome; burns; diabetes; blood transfusion=massive transfusion; urinary obstruction; dehydration; tumour lysis syndrome=tumour lysis; sepsis; hypothermia; NSAIDs=ibuprofen=nsaid; angiotensin receptor blockers=arbs=losartan; amiloride; eplerenone; type 4 renal tubular acidosis=renal tubular acidosis=type 4 rta=rta; insulin deficiency; beta blockers; trimethoprim=co trimoxazole; digoxin toxicity=digoxin; potassium sparing diuretics; heparin
tacrolimus; suxamethonium=succinylcholine; ciclosporin; low salt=salt substitutes; exercise; Gordon's=pseudohypoaldosteronism; cardiac arrest; penicillin g; sickle cell; gastrointestinal bleeding; renal transplant; fasting; fluoride poisoning; toad venom; noni juice; fist clenching; parenteral nutrition; polycystic kidney disease; adrenal haemorrhage; malignant hyperthermia; congenital adrenal hyperplasia; arginine
lysine; lupus nephritis; hypertonic saline; calcineurin inhibitors; tourniquet; reperfusion=ischaemia reperfusion; amyloidosis; mannitol; epoxide; ketoconazole; somatostatin; isoflurane; hyperkalaemic periodic paralysis; familial pseudohyperkalaemia; obstructive uropathy; drospirenone
adrenalectomy; triamterene; thrombocytosis=leucocytosis=pseudohyperkalaemia; pentamidine; aliskiren; sacubitril valsartan; nicorandil; hyperosmolality; hyporeninaemic hypoaldosteronism; finerenone
nafamostat; ureterojejunostomy

Gut, kidney, glands | Name a cause of hyponatraemia
vomiting; SIADH=syndrome of inappropriate adh; diarrhoea; diuretics=thiazides=bendroflumethiazide=indapamide=furosemide=hydrochlorothiazide=thiazide diuretics=diuretic; heart failure; cirrhosis=liver failure; psychogenic polydipsia=water intoxication=primary polydipsia=polydipsia=excess water; Addison's=adrenal insufficiency; pain; malignancy=cancer; exercise; COVID-19; low salt diet=low salt intake; small cell lung cancer=lung cancer; kidney failure=renal failure=ckd=aki; pregnancy; burns; excess IV fluid=dextrose=iv fluids=intravenous fluids=hypotonic fluids; HIV; marathon; pneumonia; tuberculosis; lymphoma; nephrotic syndrome; hypothyroidism; NSAIDs; SSRIs=ssri=sertraline=citalopram=fluoxetine=antidepressants; subdural haematoma; hyperglycaemia; spironolactone; ciprofloxacin; head injury; exercise associated=marathon running; surgery; alcohol; beer potomania=tea and toast diet=tea and toast; stroke; chronic kidney disease; ramipril=ace inhibitors; bowel obstruction; ecstasy=mdma; lung abscess; opioids=morphine; meningitis
aldosterone deficiency; sodium valproate; pancreatitis; subarachnoid haemorrhage; fistula; haloperidol=antipsychotics; carbamazepine; hyperlipidaemia=pseudohyponatraemia; hypopituitarism; tricyclics; desmopressin; near drowning; prostate cancer; positive pressure ventilation; Rocky mountain spotted fever; pancreatic cancer; multiple sclerosis; bowel preparation; brain abscess; cerebral salt wasting; asthma; sweating; malaria; tap water enema; nausea; nicotine; proton pump inhibitors=omeprazole=ppi=ppis; salt wasting nephropathy; cystic fibrosis; Sheehan's; TURP syndrome=turp; intravenous immunoglobulin; renal tubular acidosis
oxytocin; encephalitis; paraproteinaemia=myeloma; congenital adrenal hyperplasia; acute intermittent porphyria=porphyria; mineralocorticoid deficiency; medullary cystic disease; Guillain-Barre; glycine; pituitary apoplexy; analgesic nephropathy; ARDS; Legionnaires'=legionella; delirium tremens; peritonitis; cisplatin; mannitol; cyclophosphamide; sorbitol; amiodarone; leptospirosis; rhabdomyolysis; trimethoprim; venlafaxine
IVIG; vincristine; mirtazapine; hysteroscopy; duloxetine; hypertriglyceridaemia; colistin; melphalan; bortezomib; thymoma; levetiracetam; ifosfamide; pseudohypoaldosteronism; tolbutamide; chlorpropamide
nephrogenic siad; reset osmostat

Gut, kidney, glands | Name a cause of secondary hypertension
renal artery stenosis; Cushing's=cushings syndrome; phaeochromocytoma; chronic kidney disease=renal failure=kidney disease; pregnancy=pre eclampsia; Conn's=primary hyperaldosteronism=primary aldosteronism=hyperaldosteronism=aldosteronism; coarctation of the aorta=coarctation; pain; alcohol; anxiety; oral contraceptive pill=combined pill=contraceptive pill; diabetes; caffeine; steroids=corticosteroids; obstructive sleep apnoea=sleep apnoea; steroid; polycystic kidney disease=adpkd; lupus; diabetic nephropathy; hyperthyroidism; acromegaly; glomerulonephritis; cocaine; obesity; scleroderma=systemic sclerosis; oestrogen; renal cell carcinoma; nephrotic syndrome; liquorice=licorice; amphetamines; congenital adrenal hyperplasia; hypothyroidism; pyelonephritis=reflux nephropathy; NSAIDs; decongestants=pseudoephedrine; fibromuscular dysplasia; hyperparathyroidism; ciclosporin; lead; Williams
Gordon's; Turner syndrome; cannabis; mercury; acute kidney injury; raised intracranial pressure; lithium; nicotine; radiation nephritis; anabolic steroids; renal vein thrombosis; carcinoid syndrome; clonidine withdrawal; 17 alpha hydroxylase deficiency; 11 beta hydroxylase deficiency; Wilms tumour; geller; apparent mineralocorticoid excess; antiphospholipid syndrome; medullary sponge kidney; MDMA; scleroderma renal crisis; atherosclerosis; adrenal hyperplasia; aortic regurgitation; glucocorticoid remediable aldosteronism=gra; Paget's; Guillain-Barre; monoamine oxidase inhibitors
adrenocortical carcinoma; ectopic ACTH; Liddle's; arteriovenous fistula; methylphenidate; neurofibromatosis; porphyria; erythropoietin; bupropion; clozapine; deoxycorticosterone producing tumour; ketoconazole; bevacizumab; autonomic dysreflexia; venlafaxine; tacrolimus; hypercalcaemia; beriberi; phenylephrine; haemolytic uraemic syndrome; polycythaemia
sibutramine; hydronephrosis; polyarteritis nodosa; Takayasu's; abiraterone; granulomatosis with polyangiitis; sunitinib; leflunomide; desmopressin; paraganglioma; midodrine; posaconazole; mirabegron
reninoma; Page kidney

Gut, kidney, glands | Name a cause of an overactive or underactive thyroid
Graves'; iodine deficiency; Hashimoto's=hashimotos thyroiditis=autoimmune thyroiditis=autoimmune; lithium; toxic adenoma=toxic nodule=plummers; amiodarone; thyroidectomy; toxic multinodular goitre=multinodular goitre; pituitary failure=hypopituitarism=pituitary adenoma; tuberculosis; steroids; radioiodine=radioactive iodine; dopamine; ectopic thyroid; levothyroxine excess=levothyroxine; de Quervain's=subacute thyroiditis=de quervains thyroiditis; postpartum thyroiditis; carbimazole=methimazole; pregnancy; neck radiotherapy=radiotherapy; iodine excess=jod basedow=excess iodine; molar pregnancy=hydatidiform mole; pembrolizumab=nivolumab=checkpoint inhibitors=ipilimumab; Sheehan's; congenital hypothyroidism=thyroid agenesis; interferon; Riedel's; propylthiouracil; head injury; Down syndrome; iodine contrast=contrast media
interleukin 2; Turner syndrome; thyroid hormone resistance; hypothalamic disease; germ cell tumour; goitrogens=cassava=cabbage; systemic sclerosis; selenium deficiency; lingual thyroid; potassium iodide; TSH receptor mutation; thyroid cancer metastases; drug induced thyroiditis; follicular thyroid carcinoma; McCune-Albright; painless thyroiditis; hamburger thyrotoxicosis; Bamforth Lazarus; hepatic haemangioma=consumptive hypothyroidism; thalidomide; amyloidosis; sarcoidosis
perchlorate; polyglandular syndrome; phenytoin; palpation thyroiditis; carbamazepine; rifampicin; haemochromatosis; factitious; hyperemesis gravidarum; suppurative thyroiditis; Wolff Chaikoff; Pendred's; sorafenib; choriocarcinoma; sunitinib; cystinosis
alemtuzumab; stavudine; craniopharyngioma; aminoglutethimide; liothyronine; ethionamide; hypophysitis; bexarotene; dyshormonogenesis; TSHoma
struma ovarii; hashitoxicosis

Gut, kidney, glands | Name a cause of glomerulonephritis or nephritic syndrome
post streptococcal=post streptococcal glomerulonephritis=post strep=psgn=post infectious=streptococcus; lupus=lupus nephritis=sle; IgA nephropathy=bergers; Goodpasture's=anti gbm=anti glomerular basement membrane; granulomatosis with polyangiitis=wegeners=gpa; COVID-19; hepatitis B; hepatitis C; cocaine; measles; microscopic polyangiitis=mpa; mumps; myeloma; henoch schonlein purpura=hsp=iga vasculitis; coeliac; infective endocarditis=endocarditis; Alport's; membranoproliferative=mpgn=mesangiocapillary; rapidly progressive=crescentic=rpgn; HIV; eosinophilic granulomatosis with polyangiitis=churg strauss=egpa; ANCA vasculitis=vasculitis; cryoglobulinaemia; c3 glomerulopathy=dense deposit disease; thin basement membrane=thin basement membrane disease; serum sickness
malaria; Epstein-Barr; igg4 related disease; syphilis; focal segmental; staphylococcal infection; visceral abscess; pneumococcal pneumonia; typhoid; dengue; cirrhosis; rheumatoid vasculitis; diphtheria; alpha 1 antitrypsin deficiency; Guillain-Barre; shunt nephritis; IgM nephropathy; varicella; toxoplasmosis
osteomyelitis; schistosomiasis; monoclonal gammopathy; cytomegalovirus; leptospirosis; parvovirus; allopurinol; rifampicin; mesangial proliferative; filariasis; haemolytic uraemic syndrome; coxsackie; Henoch; polyarteritis nodosa
levamisole; hydralazine; fibrillary; penicillamine; Sjogren's; propylthiouracil; Waldenstrom's; Behcet's
C1q nephropathy; immunotactoid

Gut, kidney, glands | Name a cause of jaundice
hepatitis=viral hepatitis=hepatitis a=hepatitis b=hepatitis c=hepatitis e; gallstones=choledocholithiasis=common bile duct stone=cbd stone=bile duct stone=biliary obstruction; liver failure; Gilbert's; cirrhosis; haemolysis=haemolytic anaemia; heart failure; alcohol; pancreatic cancer; malaria; tuberculosis; neonatal=physiological=physiological jaundice; Epstein-Barr; dehydration; lymphoma; paracetamol=paracetamol overdose; syphilis; pancreatitis; hypothyroidism; statins; cholangitis=ascending cholangitis; hepatocellular carcinoma=hcc=liver cancer; sickle cell; transfusion reaction; acute fatty liver of pregnancy; gallbladder cancer; non alcoholic fatty liver disease; oral contraceptive pill; liver metastases; autoimmune hepatitis; portal vein thrombosis; haemolytic disease of the newborn; sepsis; primary sclerosing cholangitis=psc; co amoxiclav; ampullary cancer; primary biliary cholangitis=pbc; amoebic abscess; hereditary spherocytosis; biliary atresia; thalassaemia; obstetric cholestasis=intrahepatic cholestasis of pregnancy; leptospirosis=weils; isoniazid; chlorpromazine; rifampicin
cholangiocarcinoma; cholecystitis; flucloxacillin; Wilson's; breast milk=breastfeeding; hepatitis D; yellow fever; Q fever; mushroom poisoning=amanita; Indian childhood cirrhosis; Rotor; Dubin-Johnson; carbon tetrachloride; hereditary fructose intolerance; igg4 related disease; parenteral nutrition; ischaemic hepatitis; anabolic steroids; herpes simplex; cystic fibrosis; annular pancreas; typhoid; dengue; autoimmune pancreatitis; congenital rubella; pyruvate kinase deficiency; ABO incompatibility; alpha 1 antitrypsin deficiency; G6PD deficiency; Budd-Chiari; amyloidosis; pancreatic pseudocyst; sarcoidosis; erythromycin
biliary stricture; Zellweger; toxoplasmosis; Lassa; HIV cholangiopathy; brucellosis; cytomegalovirus; veno occlusive disease; duodenal diverticulum; haemochromatosis; azathioprine; thrombotic thrombocytopenic purpura; Caroli's; haemolytic uraemic syndrome; paroxysmal nocturnal haemoglobinuria; halothane; progressive familial intrahepatic cholestasis; Crigler Najjar; ascaris; choledochal cyst; hellp; hypopituitarism; babesiosis; nitrofurantoin; terbinafine
methyldopa; galactosaemia; atazanavir; ciclosporin; erythropoietic protoporphyria; carbimazole; galactokinase; Zieve's; haemobilia; fascioliasis; tyrosinaemia; cephalohaematoma; clonorchis; Alagille; Mirizzi
Lucey Driscoll; benign recurrent intrahepatic cholestasis

Blood and cancer | Name a cause of splenomegaly
portal hypertension=cirrhosis=liver disease; malaria; glandular fever=infectious mononucleosis=epstein barr=ebv; sickle cell=sickle cell disease; leukaemia; lymphoma=hodgkins lymphoma=hodgkin lymphoma=non hodgkin lymphoma; chronic myeloid leukaemia=cml; chronic lymphocytic leukaemia=cll; thalassaemia; hepatitis; syphilis; sepsis; myeloma; haemolytic anaemia=haemolysis; polycythaemia vera=polycythaemia; leishmaniasis=visceral leishmaniasis=kala azar; metastases; hyperthyroidism; infective endocarditis=endocarditis; hereditary spherocytosis; myelofibrosis; heart failure; hairy cell leukaemia; tuberculosis; rheumatoid arthritis; lupus=sle; acute myeloid leukaemia=aml; typhoid; dengue; acute lymphoblastic leukaemia; autoimmune haemolytic anaemia; splenic cyst; splenic vein thrombosis; amyloidosis; sarcoidosis; toxoplasmosis; schistosomiasis; brucellosis; Gaucher's; leukaemias; Felty's; anti d
cat scratch disease=bartonella; storage diseases; Q fever; interleukin 2; adult onset Still's; iron deficiency; HIV; haemoglobin C; haemoglobin H; graft versus host; serum sickness; Niemann Pick; familial Mediterranean fever; common variable immunodeficiency; relapsing fever; portal vein thrombosis; african trypanosomiasis; Lyme; cystic fibrosis; congenital hepatic fibrosis; chronic granulomatous disease; hyper IgM; Kawasaki; hepatic vein thrombosis; tropical splenomegaly; essential thrombocythaemia; pyruvate kinase deficiency; vitamin B12 deficiency; splenic marginal zone lymphoma; whipple's; systemic mastocytosis; splenic haemorrhage
rubella; splenic abscess; Budd-Chiari; autoimmune lymphoproliferative syndrome; chronic myelomonocytic leukaemia; Chagas; varicella; cytomegalovirus; Castleman's; leptospirosis; Wolman; constrictive pericarditis; mucopolysaccharidosis=hurlers; haemangioma; Langerhans cell histiocytosis; hereditary elliptocytosis; prolymphocytic leukaemia; paroxysmal nocturnal haemoglobinuria; trichinosis; histoplasmosis; haemophagocytic lymphohistiocytosis=hlh; polyarteritis nodosa; babesiosis
hydatid; psittacosis; Gm1 gangliosidosis; granulomatosis with polyangiitis; angiosarcoma; ehrlichiosis; hamartoma; osteopetrosis; filgrastim; sjogren's; paratyphoid; melioidosis; berylliosis; Waldenstrom's
Rosai Dorfman; Tangier

Blood and cancer | Name a cause of thrombocytopenia
leukaemia=aml=all=cll; heparin=heparin induced thrombocytopenia=hit; alcohol; immune thrombocytopenia=itp=idiopathic thrombocytopenic purpura; liver disease=cirrhosis=portal hypertension; chemotherapy; haemolytic uraemic syndrome=hus; disseminated intravascular coagulation=dic; thrombotic thrombocytopenic purpura=ttp; hypersplenism=splenomegaly; blood loss; COVID-19; hepatitis B; viral infection=virus=viral; pregnancy=gestational; burns; HIV; aplastic anaemia=bone marrow failure; cocaine; pre eclampsia; malaria; Epstein-Barr; measles; lupus=sle; folate deficiency; myelodysplasia=myelodysplastic syndrome; penicillin; sepsis; hypothermia; ibuprofen; dengue; vitamin B12 deficiency=b12 deficiency; mumps; myeloma; hyperthyroidism; coeliac; tacrolimus; hellp; hepatitis C; massive transfusion; acute leukaemia; lymphoma; radiotherapy; bone marrow metastases; antiphospholipid syndrome; valproate=sodium valproate; Zika; Bernard Soulier; platelet clumping=pseudothrombocytopenia; rubella; quinine; chickenpox; haemodialysis
vancomycin; furosemide; carbamazepine; clopidogrel; rifampicin; myelofibrosis; linezolid; gold; tonic water; snake bite; Evans; Rocky mountain spotted fever; copper deficiency; fat embolism; preterm birth; vaccines=mmr; trisomy 13; thrombocytopenia absent radius=tar; niemann pick; ebola; grey platelet syndrome; Noonan syndrome; Crimean Congo; Jacobsen syndrome; X linked thrombocytopenia; Lyme; intra aortic balloon pump; cardiopulmonary bypass; May Hegglin; typhoid; chronic lymphocytic leukaemia; interferon; post transfusion purpura; type 2b von Willebrand; Fanconi anaemia; MYH9 related disease; digoxin; megaloblastic anaemia; helicobacter pylori
schulman upshaw; acquired amegakaryocytic; Wiskott Aldrich; vaccine induced immune thrombotic thrombocytopenia=vitt; ECMO; phenytoin; brucellosis; cytomegalovirus; amiodarone; rituximab; leptospirosis; Gaucher's; trimethoprim; ceftriaxone; hantavirus; gemcitabine; ranitidine; neonatal alloimmune thrombocytopenia=nait; paroxysmal nocturnal haemoglobinuria=pnh; Alport's; quinidine; Kasabach Merritt; mitomycin; babesiosis; necrotising enterocolitis; oxaliplatin; DiGeorge; piperacillin
anaplasmosis; ehrlichiosis; olaparib; ganciclovir; methyldopa; thiazides; congenital amegakaryocytic thrombocytopenia; dyskeratosis congenita; haemophagocytic lymphohistiocytosis; valganciclovir; antiepileptics; HHV6; chlorothiazide; ticlopidine; eptifibatide; abciximab; tirofiban
inotersen; Paris Trousseau

Blood and cancer | Name a cause of haemolytic anaemia
sickle cell=sickle cell disease; G6PD deficiency=g6pd; hereditary spherocytosis=spherocytosis; transfusion reaction=blood transfusion=abo incompatibility; autoimmune=warm autoimmune=cold agglutinin=aiha=autoimmune haemolytic anaemia; malaria; thalassaemia; mechanical heart valve=heart valve=prosthetic valve=mechanical valve=prosthetic heart valve=metallic heart valve; HIV; haemolytic disease of the newborn=rhesus disease; lymphoma; syphilis; thrombotic thrombocytopenic purpura=ttp=maha=microangiopathic haemolytic anaemia; ulcerative colitis; haemolytic uraemic syndrome=hus; disseminated intravascular coagulation=dic; tacrolimus; hereditary elliptocytosis; fava beans=broad beans=favism; pre eclampsia; glandular fever; Epstein-Barr=ebv; march haemoglobinuria; lupus=sle; sulfonamides=co trimoxazole; penicillin; aortic stenosis; chronic lymphocytic leukaemia=cll; pyruvate kinase deficiency; quinine; vasculitis; mycoplasma=mycoplasma pneumoniae; levodopa; cephalosporins; paroxysmal nocturnal haemoglobinuria=pnh; dapsone; nitrofurantoin; primaquine; methyldopa; hypersplenism; Wilson's; lead poisoning
e coli; snake venom=snake bite; burns; Evans; haemoglobin C; haemoglobin H; metastatic cancer; bee sting; copper toxicity; vitamin E deficiency; methylene blue; ventricular assist device; freshwater drowning; brown recluse spider bite; Rh null; spur cell anaemia; checkpoint inhibitors; unstable haemoglobin; malignant hypertension; dialysis; cardiopulmonary bypass; extracorporeal circulation; typhoid; antiphospholipid syndrome; nalidixic acid; IVIG=intravenous immunoglobulin; henna; mefenamic acid; oroya fever; interferon; aldolase deficiency; glucose phosphate isomerase deficiency
hexokinase deficiency; glutathione synthetase deficiency; phosphofructokinase deficiency; scleroderma; leishmaniasis; clostridial sepsis; southeast asian ovalocytosis; clostridium perfringens; naphthalene=mothballs; cytomegalovirus; ribavirin; isoniazid; ceftriaxone; rifampicin; lecithin cholesterol acyltransferase deficiency; hereditary pyropoikilocytosis; hereditary stomatocytosis; bartonella; paroxysmal cold haemoglobinuria; erythropoietic porphyria; quinidine; pyrimidine 5 nucleotidase deficiency; hellp
sulfasalazine; babesiosis; piperacillin; procainamide; hypophosphataemia; arsine; fludarabine; phenazopyridine; Waldenstrom's; abetalipoproteinaemia; rasburicase; chlorates; xerocytosis; Zieve's
triose phosphate isomerase deficiency; Mccleod

Blood and cancer | Name a type or subtype of lymphoma
diffuse large B cell=dlbcl; non-Hodgkin=non hodgkins=non hodgkin; Hodgkin=hodgkins=hodgkin; follicular; Burkitt's; mantle cell; marginal zone; small lymphocytic; cutaneous T cell=mycosis fungoides; MALT; nodular sclerosing=nodular sclerosis; Waldenstrom's=lymphoplasmacytic; adult T cell=adult t cell leukaemia lymphoma; peripheral T cell; primary CNS=cns; lymphocyte rich; anaplastic large cell; lymphocyte depleted; mixed cellularity; angioimmunoblastic T cell; nodular lymphocyte predominant; sezary=sezary syndrome; high grade B cell=double hit; post transplant; gray zone; nasal type; hairy cell=hairy cell leukaemia
extranodal NK/T cell=nk t cell; mediterranean=immunoproliferative small intestinal disease; composite; breast implant associated; gamma delta T cell; Richter's transformation; follicular T cell; primary effusion; ALK positive large B cell; fibrin associated; intravascular large B cell=intravascular; classical Hodgkin; primary mediastinal B cell; enteropathy associated T cell=enteropathy associated; primary cutaneous diffuse large B cell leg type; diffuse follicle centre; paediatric follicular; testicular; splenic marginal zone
primary cutaneous follicle centre; granulomatous slack skin; EBV positive diffuse large B cell; endemic Burkitt; primary cutaneous CD8 positive; sporadic Burkitt; monocytoid B cell; T cell histiocyte rich large B cell; hepatosplenic T cell; primary cutaneous anaplastic large cell; intraocular; duodenal type follicular; lymphoblastic; ALK negative anaplastic large cell
subcutaneous panniculitis like T cell; HHV8 positive diffuse large B cell; Lennert; lymphomatoid granulomatosis; pagetoid reticulosis; immunoblastic; lymphomatoid papulosis; plasmablastic
hydroa vacciniforme like; monomorphic epitheliotropic intestinal T cell

Blood and cancer | Name a paraneoplastic syndrome or feature
Cushing's=ectopic acth; hypercalcaemia=ectopic pth=pthrp; SIADH=hyponatraemia; cachexia=weight loss; Lambert-Eaton=lems; deep vein thrombosis=dvt; clubbing=hypertrophic pulmonary osteoarthropathy=hpoa=hypertrophic osteoarthropathy; dermatomyositis; fever; hypertension; anaemia; carcinoid syndrome; cerebellar degeneration=paraneoplastic cerebellar degeneration=cerebellar ataxia; limbic encephalitis=encephalitis; Trousseau's=thrombophlebitis migrans=migratory thrombophlebitis=thrombophlebitis; hyperthyroidism; myasthenia gravis; pruritus; polycythaemia; acanthosis nigricans; stiff person syndrome=stiff person; peripheral neuropathy=sensory neuropathy=neuropathy; nephrotic syndrome=membranous nephropathy; hypoglycaemia; anti-NMDA receptor encephalitis=nmda encephalitis; ataxia; disseminated intravascular coagulation; leukaemoid reaction; vasculitis; sensory neuronopathy; acromegaly; hirsutism; paraneoplastic pemphigus=pemphigus; polymyositis; gynaecomastia; thrombocytosis; necrolytic migratory erythema
opsoclonus myoclonus; hypercortisolism; erythrocytosis; good's syndrome; Sweet's syndrome; minimal change disease; POEMS; digital ischaemia=raynauds; retinopathy=cancer associated retinopathy; intestinal pseudo obstruction; motor neurone disease; immune thrombocytopenia; tripe palms; acquired ichthyosis; pure red cell aplasia; neuromyotonia=isaacs; melanoma associated retinopathy; autonomic neuropathy; optic neuritis; tumour induced osteomalacia=oncogenic osteomalacia; autoimmune haemolytic anaemia; lactic acidosis; brainstem encephalitis; Stauffer's; amyloidosis; palmar fasciitis; pancreatic panniculitis
scleroderma; non bacterial thrombotic endocarditis=marantic endocarditis; pityriasis rotunda; dermatitis herpetiformis; Doege Potter; encephalomyelitis; chorea; ichthyosis; eosinophilia; necrotising myopathy; bilateral diffuse uveal melanocytic proliferation; bullous pemphigoid; remitting seronegative symmetrical synovitis=rs3pe; myelopathy; polymyalgia rheumatica; hypertrichosis lanuginosa; erythroderma; pyoderma gangrenosum; panniculitis
erythromelalgia; erythema gyratum repens; multicentric reticulohistiocytosis; Leser Trelat; osteoarthropathy; virilisation; acrokeratosis; hyperreninism; erythema annulare centrifugum; hyperamylasaemia; cushingoid; granulocytosis
pachydermatoglyphy; Bazex

Cancer and immune medicines | Name a monoclonal antibody
rituximab; adalimumab=humira; trastuzumab=herceptin; infliximab; bevacizumab; nivolumab; pembrolizumab; omalizumab; denosumab; natalizumab; tocilizumab; ipilimumab; cetuximab; evolocumab; alemtuzumab; vedolizumab; dupilumab; basiliximab; abciximab; ocrelizumab; eculizumab; secukinumab; ustekinumab; golimumab; alirocumab; ranibizumab; canakinumab; risankizumab; guselkumab; lecanemab; emicizumab; blinatumomab; ixekizumab; sarilumab; certolizumab; idarucizumab; bezlotoxumab; romosozumab; erenumab; ofatumumab; pertuzumab; panitumumab; durvalumab; atezolizumab; daratumumab; palivizumab; benralizumab; mepolizumab; belimumab; daclizumab; trastuzumab deruxtecan=enhertu; tildrakizumab; bimekizumab; brodalumab; tezepelumab; reslizumab; ravulizumab; obinutuzumab
talquetamab; epcoritamab; glofitamab; teclistamab; amivantamab; mosunetuzumab; nemolizumab; lebrikizumab; raxibacumab; obiltoxaximab; sutimlimab; ublituximab; siltuximab; emapalumab; spesolimab; inotuzumab=inotuzumab ozogamicin; gemtuzumab=gemtuzumab ozogamicin; brentuximab=brentuximab vedotin; ramucirumab; necitumumab; dinutuximab; elotuzumab; isatuximab; teplizumab; ibalizumab; nirsevimab; muromonab; caplacizumab; crizanlizumab; burosumab; brolucizumab; faricimab; inebilizumab; satralizumab; tremelimumab; dostarlimab; cemiplimab; avelumab; anifrolumab; teprotumumab; aducanumab; eptinezumab; galcanezumab; fremanezumab
evinacumab; cendakimab; nipocalimab; rozanolixizumab; pozelimab; vilobelimab; crovalimab; axatilimab; sibeprenlimab; divozilimab; netakimab; sirukumab; briakinumab; etrolizumab; nimotuzumab; epratuzumab; itolizumab; tositumomab; efalizumab; elranatamab; toripalimab; tislelizumab; relatlimab; sacituzumab=sacituzumab govitecan; enfortumab=enfortumab vedotin; polatuzumab=polatuzumab vedotin; sotrovimab; mirikizumab; lanadelumab; zolbetuximab; tarlatamab
mogamulizumab; adebrelimab; ivonescimab; cadonilimab; serplulimab; zimberelimab; sugemalimab; cosibelimab; olokizumab; abelacimab; clesrovimab; depemokimab; garadacimab; marstacimab; concizumab; penpulimab; camrelizumab; sintilimab; retifanlimab
donanemab; tralokinumab

Cancer and immune medicines | Name a kinase inhibitor
imatinib; erlotinib; gefitinib; ibrutinib; sunitinib; lapatinib; tofacitinib; sorafenib; crizotinib; vemurafenib; dasatinib; nilotinib; palbociclib; baricitinib; ruxolitinib; osimertinib; everolimus; sirolimus; regorafenib; pazopanib; afatinib; axitinib; dabrafenib; lorlatinib; nintedanib; alectinib; zanubrutinib; acalabrutinib; upadacitinib; cabozantinib; abemaciclib; ribociclib; lenvatinib; trametinib; ponatinib; bosutinib; encorafenib; binimetinib; cobimetinib; ceritinib; brigatinib
duvelisib; fruquintinib; quizartinib; pirtobrutinib; selumetinib; tivozanib; ritlecitinib; deucravacitinib; abrocitinib; filgotinib; dacomitinib; momelotinib; pacritinib; fedratinib; ripretinib; avapritinib; futibatinib; pemigatinib; erdafitinib; capmatinib; tepotinib; pralsetinib; selpercatinib; entrectinib; larotrectinib; alpelisib; idelalisib; midostaurin; vandetanib; tucatinib; neratinib
remibrutinib; deuruxolitinib; canertinib; fasudil; ensartinib; savolitinib; delgocitinib; leniolisib; umbralisib; belumosudil; infigratinib; peficitinib; mobocertinib; tovorafenib; inavolisib; lazertinib; repotrectinib; temsirolimus; fostamatinib; pexidartinib; capivasertib; copanlisib
zongertinib; evobrutinib; taletrectinib; sunvozertinib; orelabrutinib; tirabrutinib; surufatinib; anlotinib; icotinib; olmutinib; vimseltinib; rilzabrutinib; itacitinib; tolebrutinib
asciminib; gilteritinib

Bones, joints, skin | Name a type of vasculitis
giant cell arteritis=temporal arteritis=gca=giant cell; Kawasaki; polyarteritis nodosa=pan; granulomatosis with polyangiitis=wegeners=gpa; henoch schonlein purpura=hsp=iga vasculitis; Takayasu's; microscopic polyangiitis=mpa; eosinophilic granulomatosis with polyangiitis=churg strauss=egpa; Buerger's=thromboangiitis obliterans; Behcet's; Goodpasture's=anti gbm; leucocytoclastic=cutaneous small vessel=hypersensitivity; lupus; rheumatoid; urticarial=hypocomplementaemic urticarial; cryoglobulinaemic=cryoglobulinaemia; drug induced
renal limited; hepatitis B associated; hepatitis C associated; primary CNS=primary angiitis of the cns; COVID toes; infectious; pauci immune=anca associated; Eales disease; retinal; acute haemorrhagic oedema of infancy; levamisole induced
Cogan's; SAVI; isolated aortitis; paraneoplastic; cutaneous polyarteritis nodosa; sarcoid; Susac's; Sjogren's
erythema induratum; syphilitic aortitis=aortitis; IgG4 related aortitis; livedoid; erythema elevatum diutinum
VEXAS; deficiency of adenosine deaminase 2=dada2
? small vessel; large vessel; medium vessel

Bones, joints, skin | Name a cause of erythema nodosum
inflammatory bowel disease=crohns=ulcerative colitis=ibd; streptococcal infection=streptococcus=strep throat=strep; sarcoidosis; pregnancy; tuberculosis; oral contraceptive pill=contraceptive pill; COVID-19; hepatitis C; HIV; hepatitis; aspirin; measles; lupus; syphilis; penicillin; idiopathic; tetracycline; coeliac; gonorrhoea; carcinoid; shigella; sulfonamides=sulphonamides; Behcet's; lymphoma=hodgkins lymphoma=cancer; Epstein-Barr=glandular fever; herpes simplex; salmonella; leprosy; chlamydia; tonsillitis; amoxicillin; campylobacter; mycoplasma; yersinia; histoplasmosis; coccidioidomycosis; gold
Sweet's syndrome; cat scratch disease=bartonella; hepatitis B; Q fever; renal cancer; pancreatic cancer; oral oestrogen; vaccines; reactive arthritis; leukaemia; radiotherapy; antiphospholipid syndrome; Whipple's; hodgkin; pertussis; igA nephropathy; atypical mycobacteria; thalidomide; meningococcal; dermatophytosis=ringworm; helicobacter pylori; toxoplasmosis; leishmaniasis; ankylosing spondylitis; diverticulitis; phenytoin; brucellosis; klebsiella
parvovirus b19; cytomegalovirus; hookworm; leptospirosis; omeprazole; bromides; azathioprine; aspergillosis; filariasis; isotretinoin; tularaemia; minocycline; infliximab; rickettsia; dapsone; trichomoniasis; ascaris; iodides; sulfonylureas; montelukast
giardiasis; Takayasu's; psittacosis; granulomatosis with polyangiitis; Sjogren's; blastomycosis; cryptococcosis; vemurafenib; chancroid; clostridioides difficile; sporotrichosis; propylthiouracil
moraxella; lymphogranuloma venereum

Bones, joints, skin | Name a blistering skin condition
burns=burn=scald=scalds=sunburn; herpes simplex=cold sore; chickenpox=shingles=varicella zoster=varicella=herpes zoster=zoster; pemphigus vulgaris=pemphigus; bullous pemphigoid=pemphigoid; toxic epidermal necrolysis=ten; Stevens-Johnson=stevens johnson syndrome=sjs; dermatitis herpetiformis; impetigo=bullous impetigo; epidermolysis bullosa; hand foot and mouth=hfmd; contact dermatitis=allergic contact dermatitis=eczema; insect bites; friction blister=friction; staphylococcal scalded skin syndrome=scalded skin=ssss; scabies; erythema multiforme; porphyria cutanea tarda=porphyria; pompholyx=dyshidrotic eczema; fixed drug eruption; linear IgA; frostbite; bullous lupus; mucous membrane pemphigoid=cicatricial pemphigoid; paraneoplastic pemphigus; pemphigoid gestationis=herpes gestationis; eczema herpeticum; pemphigus foliaceus; phytophotodermatitis; Sweet's syndrome; snake bite
gunther disease; jellyfish sting; coma blisters; Grover's; congenital syphilis; Hailey Hailey; polymorphic eruption of pregnancy; polymorphic light eruption; chronic bullous disease of childhood; anti laminin gamma 1; barbiturate overdose; subcorneal pustular dermatosis=sneddon wilkinson; Weber Cockayne; bullous drug eruption; bullosis diabeticorum=diabetic bullae; larva migrans; IgA pemphigus; bullous tinea pedis=tinea=tinea pedis; bullous amyloidosis; pemphigus erythematosus; bullous scleroderma; Kindler
vibrio vulnificus; staphylococcal impetigo; staphylococcal; bullous lichen planus; junctional epidermolysis bullosa; epidermolysis bullosa simplex; bullous ichthyosis; hereditary coproporphyria; dystrophic epidermolysis bullosa; erysipelas; bullous mastocytosis; variegate porphyria; blistering distal dactylitis; pemphigus herpetiformis; miliaria; cantharidin
bullous pyoderma gangrenosum; epidermolysis bullosa acquisita; pemphigus vegetans; kaposi varicelliform; incontinentia pigmenti; hydroa vacciniforme; acute generalised exanthematous pustulosis; mpox; Darier's; pseudoporphyria
lichen planus pemphigoides; Paederus dermatitis

Bones, joints, skin | Name a skin cancer or premalignant skin lesion
basal cell carcinoma=bcc=basal cell=rodent ulcer; squamous cell carcinoma=scc=squamous cell; melanoma=malignant melanoma; actinic keratosis=solar keratosis; Bowen's=scc in situ=squamous cell carcinoma in situ; superficial spreading melanoma; lentigo maligna=lentigo maligna melanoma=melanoma in situ; nodular melanoma; Kaposi's=kaposi sarcoma; keratoacanthoma; Merkel cell=merkel cell carcinoma; dysplastic naevus=atypical naevus=dysplastic mole=atypical mole; mycosis fungoides=cutaneous t cell lymphoma=sezary=cutaneous lymphoma; leukoplakia; amelanotic melanoma; acral lentiginous melanoma; clear cell sarcoma; skin metastases; cutaneous horn; superficial basal cell carcinoma; stewart treves; spindle cell carcinoma; cutaneous B cell lymphoma; mucosal melanoma; sebaceous carcinoma
sebaceous gland carcinoma; nodular basal cell carcinoma; leukaemia cutis; sclerosing sweat duct carcinoma; mucinous carcinoma; adenoid cystic carcinoma; digital papillary adenocarcinoma; verrucous carcinoma; subungual melanoma; malignant fibrous histiocytoma=pleomorphic sarcoma; epithelioid sarcoma; desmoplastic melanoma; Pinkus; arsenical keratosis; naevus sebaceous; actinic cheilitis; extraskeletal ewing; liposarcoma
spitzoid melanoma; naevoid melanoma; pilomatrix carcinoma; morphoeic basal cell carcinoma; trichilemmal carcinoma; vulval intraepithelial neoplasia; atypical fibroxanthoma; Marjolin's ulcer=marjolin; leiomyosarcoma; angiosarcoma; extramammary Paget's=pagets; congenital melanocytic naevus; dermatofibrosarcoma protuberans=dfsp
syringoid eccrine carcinoma; eccrine porocarcinoma=porocarcinoma; microcystic adnexal carcinoma; erythroplakia; lymphomatoid papulosis; bowenoid papulosis; porokeratosis; erythroplasia of Queyrat
spiradenocarcinoma; hidradenocarcinoma

Bones, joints, skin | Name a nail sign
koilonychia=spoon nails=spoon shaped nails; pitting=nail pitting; clubbing; splinter haemorrhages=splinter haemorrhage; leukonychia; onycholysis; Beau's lines=beau=transverse ridges; nail biting; spoon; nail fold infarcts; pallor; cyanosis; ridging; paronychia; periungual telangiectasia; half and half nails=lindsays=half and half=lindsays nails; green nails=pseudomonas; yellow nails=yellow nail; Terry's nails=terry; Mees' lines=mees; ingrown toenail=onychocryptosis=ingrown nail; periungual fibroma=koenen tumour=ungual fibroma; Muehrcke's lines=muehrcke; subungual haematoma; melanonychia; onychogryphosis; oil drop=oil spot=salmon patch; Russell's; onychomycosis=fungal nail infection=fungal infection
chevron nail; median canaliform dystrophy=habit tic; brittle nails; twenty nail dystrophy; racquet nail; Hutchinson's; sandpaper nails; nicotine staining; red lunula; blue lunula=azure lunula; pincer nails; capillary refill; dilated capillary loops; Plummer's=plummers nails; thickening=pachyonychia; glomus tumour; absent lunula; dorsal pterygium; longitudinal ridging; transverse ridging; triangular lunula; ventral pterygium
subungual melanoma; longitudinal erythronychia; longitudinal melanonychia; transverse leukonychia; Dawber; pterygium; Lovibond; subungual hyperkeratosis; malalignment; onychauxis; anonychia; onychoschizia; onychorrhexis; brachyonychia; onychomadesis; Quincke's=quincke
retronychia; elkonyxis; dolichonychia; platonychia; onychopapilloma; pseudoclubbing; micronychia; onychoatrophy; Schamroth's; onychotillomania
onychomatricoma; trachyonychia

Bones, joints, skin | Name an antibody used in rheumatology testing
anti CCP=ccp=anti citrullinated protein antibody=acpa=cyclic citrullinated peptide=anti cyclic citrullinated peptide; ANA=antinuclear antibody; rheumatoid factor=rf; anti-Ro=ro=ssa=anti ssa=ro52; anti-dsDNA=anti double stranded dna=dsdna; ANCA=anti neutrophil cytoplasmic antibody; anti-La=la=ssb=anti ssb; anti-Sm=anti smith=smith; anti-Jo-1=jo1=anti jo 1; anti mitochondrial; c-ANCA=anti pr3=pr3=proteinase 3=anti proteinase 3; p-ANCA=anti mpo=mpo=myeloperoxidase; anti-Scl-70=scl 70=anti topoisomerase=anti scl70=anti topoisomerase 1=anti topoisomerase i; anti centromere=anticentromere=centromere; anti cardiolipin=cardiolipin=anticardiolipin=antiphospholipid; extractable nuclear antigen=ena; anti-Mi-2=mi2=anti mi 2; anti histone=histone; anti RNP=rnp=anti u1 rnp=u1 rnp; anti beta 2 glycoprotein=beta 2 glycoprotein; anti-RNA polymerase III=rna polymerase iii=anti rna polymerase 3; lupus anticoagulant; anti Ha; anti Th/To; anti-Ku=ku; anti KS; anti mj; anti M3; anti 14 3 3 eta; anti OJ; anti CarP; anti neuronal
anti SAE=sae; anti EJ; anti Zo; anti endothelial cell; anti chromatin; anti ribosomal P=ribosomal p; anti keratin; anti SRP=srp; anti nmda; anti GBM; anti-PM/Scl=pm scl; anti prothrombin; anti nucleosome=nucleosome; anti lactoferrin; anti elastase; anti ssdna; anti annexin; anti PCNA; anti phosphatidylserine; anti-C1q=c1q; anti angiotensin receptor; anti PDGFR; anti cenp a; anti cenp b
anti perinuclear factor; anti PL12=pl12; anti RuvBL; anti eIF2B; anti NOR90; anti Rpp25; anti gp210; anti sp100; anti DFS70; anti FHL1; anti cN1A; anti fibrillarin=fibrillarin; anti PL7=pl7; anti NXP2=nxp2; anti-TIF1=tif1=tif1 gamma=anti tif1 gamma; anti HMGCR=hmgcr; anti MDA5=mda5
anti streptolysin; anti ro60; anti ro52; anti p155 140; anti alpha fodrin; anti U3 rnp; anti neutrophil elastase; anti citrullinated vimentin; cryoglobulins; LAMP2
anti bicaudal d2; anti U11 u12

Bones, joints, skin | Name a cause of carpal tunnel syndrome
pregnancy; diabetes; rheumatoid arthritis; hypothyroidism; obesity; acromegaly; heart failure; repetitive use=repetitive strain=rsi=repetitive strain injury=overuse; hepatitis c; burns; trauma; wrist fracture=colles fracture=colles=distal radius fracture; steroids; oral contraceptive pill; lupus; oedema; osteoarthritis; work; tight cast; renal failure; dialysis=haemodialysis; menopause; gout; cirrhosis; amyloidosis=amyloid; lactation; idiopathic; ganglion; lunate dislocation; scleroderma; lipoma; synovitis; pseudogout
wheelchair use; growth hormone; square wrist; interleukin 2; vibration=vibrating tools; insulin; persistent median artery; anomalous muscle; tuberculosis; carpal coalition; septic arthritis; median artery aneurysm; giant cell tumour of tendon sheath; vitamin b6 deficiency; Lyme; charcot marie tooth; leprosy; Cushing's; psoriatic arthritis; bifid median nerve; aromatase inhibitors=anastrozole; myeloma; Paget's; carpal bossing; long finger flexor hypertrophy
haematoma; haemophilia; sarcoidosis; arteriovenous fistula; anticoagulants; eosinophilic fasciitis; amyloid beta 2 microglobulin; hereditary neuropathy with liability to pressure palsies=hnpp; Leri Weill; hyperparathyroidism; transthyretin amyloidosis; haemangioma; calcific tendinitis; Raynaud's; histoplasmosis; schwannoma; danazol; hypoparathyroidism
polymyalgia rheumatica; tenosynovitis; mucopolysaccharidosis; exostosis=osteophyte; sporotrichosis; malunion; multicentric reticulohistiocytosis; fibrolipoma; mucolipidosis; Kienbock's; neurofibroma
palmaris profundus; lipofibromatous hamartoma

Bones, joints, skin | Name a cause of a hot swollen joint
septic arthritis=septic joint=infection=staphylococcus aureus=staph aureus; rheumatoid arthritis; gout=crystal arthropathy; trauma; reactive arthritis=reiters; pseudogout=cppd=calcium pyrophosphate; osteoarthritis; haemarthrosis; hepatitis B; fracture; syphilis; psoriatic arthritis; mumps; ulcerative colitis; warfarin=anticoagulants; gonococcal arthritis=gonorrhoea=disseminated gonococcal infection; metastases; haemophilia; coeliac; bursitis; cellulitis; Crohn's; foreign body; loose body; bone tumour; Lyme arthritis=lyme=lyme disease; ligament injury=acl tear=ligament rupture; viral arthritis; Baker's cyst; enteropathic arthritis=inflammatory bowel disease; rheumatic fever; meniscal tear=meniscal injury; lupus=sle; juvenile idiopathic arthritis=jia; cruciate ligament injury; anterior cruciate ligament rupture; sarcoidosis; osteomyelitis
ankylosing spondylitis; adult still; ross river; Wilson's; reflex sympathetic dystrophy=complex regional pain syndrome; adult onset Still's=stills; Milwaukee shoulder=basic calcium phosphate=hydroxyapatite; sickle cell crisis; serum sickness; prosthetic joint infection; traps; sweets; familial Mediterranean fever; tuberculous arthritis=tuberculosis; steroid injection flare; Charcot joint=charcot; fungal arthritis; leukaemia; checkpoint inhibitors; muckle wells; bacterial endocarditis; acute lymphoblastic leukaemia; scurvy; Whipple's; plant thorn synovitis; synovial sarcoma; rubella; transient synovitis
Reiter; blau; acne fulminans; avascular necrosis; vasculitis; amyloidosis; chikungunya; palindromic rheumatism; mycoplasma; Lofgren; brucellosis; parvovirus; pigmented villonodular synovitis=pvns=tenosynovial giant cell tumour; hyperlipidaemia; pancreatitis panniculitis arthritis; hyperparathyroidism; haemochromatosis; haemangioma; coxsackie; hydrarthrosis=intermittent hydrarthrosis; Lesch Nyhan
dermatomyositis; gout tophus; poncet; sapho; polymyalgia rheumatica; relapsing polychondritis; osteoid osteoma; synovial chondromatosis; hypertrophic osteoarthropathy; osteochondritis dissecans; henoch schonlein purpura; kingella; Behcet's
ochronosis; multicentric reticulohistiocytosis

Clinical skills | Name a surgical incision
midline=laparotomy=midline laparotomy=upper midline=lower midline=lower midline laparotomy; Lanz; Pfannenstiel; gridiron=mcburneys=muscle splitting; median sternotomy=sternotomy; Kocher's=subcostal=kochers subcostal; Lower segment; collar; rooftop=chevron; McBurney; thoracotomy=posterolateral thoracotomy=anterolateral thoracotomy; tracheostomy; paramedian; appendicectomy; Rutherford Morison=hockey stick; Mercedes Benz=mercedes; Joel-Cohen; laparoscopic port=laparoscopic; loin=flank=lumbotomy; transverse; infraumbilical=umbilical; coronal; clamshell; inguinal; episiotomy; McEvedy; lazy S; battle; T shaped; Henry; Y shaped; Wise pattern; Watson Jones; inverted T; Thompson; Moore; Smith Petersen
blair; Lynch; Gibson; Turner Warwick; Boyd; Elliott; Weber Ferguson; bikini; bilateral subcostal=double kocher; radial; classical caesarean; rosen; caldwell luc; mini laparotomy; elliptical; lockwood; mini sternotomy; Killian; gillies; Cruciate; Fergusson; Bruner; axillary; Hardinge; perineal; lateral canthotomy; risdon
retroperitoneal; dorsal lumbotomy; anterolateral; transverse supraumbilical; medial parapatellar; posterolateral; Cherney; suprapubic; lempert; fasciotomy; inframammary; parasagittal; Kocher Langenbeck; retrosigmoid; pterional; McKissock; periareolar; thoracoabdominal; Kustner; Maylard
submammary; endaural; postauricular; macfee; schobinger; Phemister; supraumbilical; hemisternotomy; Ludloff; deltopectoral; circumareolar; bicoronal
Makuuchi; lotheissen

Clinical skills | Name an abdominal examination sign or point
Murphy's; Mcburney's=mcburney; Rovsing's; grey Turner's; guarding; Cullen's; rigidity; psoas=iliopsoas; Blumberg's=rebound tenderness; Boas'; Courvoisier's=courvoisiers law; obturator; Carnett's; sister mary joseph=sister mary joseph nodule; Markle's=heel drop; bowel sounds; Aaron's; Turner's; Cope's; fluid thrill; Zachary Cope; pulsatile mass; percussion tenderness; puddle; chandelier; shifting dullness; visible peristalsis; tinkling bowel sounds; Virchow's node=troisiers=virchow; Dunphy's; Castell's; spider naevi; ascites; distension; caput medusae; bruit; splenomegaly
hepatomegaly; Kehr's; Cruveilhier Baumgarten; london; Dance's; Fox's; Ten Horn; string; kidney punch; Boas point; liver scratch; olive; Lloyd's; Nixon's; Bryant's; Inverted Murphy; Fitz Hugh curtis; Stokes; hooking=middleton; Mayo Robson; rectal shelf=blumer's shelf; Traube's space; Munro's; seatbelt; Riedel's lobe; Boas's; Sonographic Murphy
Danforth; obliterated liver dullness=jobert; Rosenstein's; courvoisier terrier; Halsted's; ballance; charcot; Dieulafoy's triad; Trousseau; Fothergill's; kocher; Dott; succussion splash; Lanz; Ortner's; Bassler; Kehrer; hepatojugular reflux; Claybrook; Rigler's
Bartomier michelson; Ransohoff; Howship-Romberg; Aure Rozanova; Gersuny; Auenbrugger; Voskresensky; Bouveret; Sitkovskiy=sitkowski; Mannkopf; Chilaiditi's; Stierlin's
massouh; Volkovich

Clinical skills | Name a score or scale used in clinical practice
BMI=body mass index; Wells; Glasgow coma scale=gcs=glasgow coma score; Apgar; MUST; NEWS=news2=national early warning score; visual analogue scale=visual analogue=vas=pain; MMSE=mini mental state examination=mini mental; CURB-65; CAGE; CHA2DS2-VASc=chads vasc=cha2ds2 vasc=chadvasc; AVPU; 4AT=four at=4at; MRC power scale=medical research council=mrc; HAS-BLED; Berlin; Bishop; GAD-7; Child-Pugh; MoCA=montreal cognitive assessment; AUDIT; Bristol stool chart=bristol stool=bristol; AMTS=abbreviated mental test=amt4=abbreviated mental test score; Ottawa ankle rules=ottawa; SOFA; Salter-Harris; clinical frailty=rockwood; Forrest; Tanner; ASA; PHQ-9; Framingham; TNM; CHADS2=cha2ds2=chads; Snellen; Waterlow; NYHA; FRAX; CIWA; Centor; QRISK=qrisk3; NIHSS; ABCD2; qSOFA; Light's criteria=light; WHO performance status; Jones criteria=jones; FACES pain scale=wong baker; ASIA; GRACE; HADS=hospital anxiety and depression; Duke criteria=duke; Modified early warning; confusion assessment method=cam; apache=apache ii; injury severity score=iss; Imrie=modified glasgow; Beck Depression Inventory=beck depression=beck=bdi; Six CIT; Numerical rating scale; ORBIT; DASH; Geneva; Ann Arbor; Norton; mini cog; Rankin=modified rankin; Visual acuity; NEXUS; GCS paediatric=paediatric glasgow coma scale; Morse; Edinburgh Postnatal Depression Scale=epds; WHO analgesic ladder; Fitzpatrick; Dukes'; BI-RADS=bi rads; Glasgow-Blatchford=blatchford=gbs; Gleason; Braden; Alvarado; MELD; PERC; Epworth; Oswestry; TIMI; Cormack-Lehane; Barthel; Ranson; Rockall; RASS; Breslow; ECOG; Killip; IPSS; PESI; Aldrete; PCL5; FLACC; Mallampati; feverpain; DAS28; FOUR score; HIT 6; AIR=appendicitis inflammatory response; 4Ts=four ts; HEART score=heart; Child; GOLD; EAT 26; M CHAT; STOP BANG; CATCH; King's College criteria=kings college; Timed up and go; Garden; Los Angeles; RCRI=lee; West Haven; SAD PERSONS; Medical outcomes=sf 36; SMART COP; MESS=mangled extremity severity score; Michigan; Constant; Toronto clinical; ASPECTS; trauma score; GAP; Asthma control test; Harris hip; Young mania; Clinical global impression; Functional independence measure; Canadian CT head; ACE III=addenbrookes; Pearl index; Pittsburgh sleep quality index; Behavioural pain scale; Brief pain inventory
Canadian C spine; Gross motor function classification system=gmfcs; Hamilton; Tokyo; Murray; POEM; Marshall; Denver; Barcelona; New injury severity; FIB-4=fib4; AIMS; Canadian Cardiovascular Society=ccs; RIFLE; Brief psychiatric rating; Ottawa knee; McGill pain; revised trauma score; CDR=clinical dementia rating; PREDICT; Montreal; Berg balance; P POSSUM; ICH score; Fisher; Yale observation; Reynolds; Vienna; Palliative performance scale; abbreviated injury scale; CRIES; Bloom Richardson; Duke treadmill; Manning; Paediatric trauma score; Hunt and Hess; Simpson Angus; Raven; Geriatric Depression Scale; Dutch lipid clinic network; PSI=pneumonia severity index; PHQ-2; Mayo; Van Nuys; Wagner; Brock; Simon Broome; AKIN; Braden Q; Cornell; Harvey Bradshaw; Prague; Edmonton; St George's respiratory questionnaire; IPI=international prognostic index; Norris; CRUSADE; Insomnia severity index; SYNTAX; Cobb; Ramsay; PRISM; San Francisco syncope; Katz; Rutherford; Hurley; LI RADS; Vanderbilt; Borg; STS; Rai; Ballard; Robson; Lung RADS; Rancho; Nottingham prognostic index; WFNS=world federation of neurosurgical societies; Savary Miller; Pediatric appendicitis score; Y-BOCS; EQ 5D; PI RADS; TI RADS; Silverman; Parkland; Horowitz; Durie Salmon; Crohn's disease activity index=cdai; BODE; Nugent; CHALICE; Lawton; Fontaine; Bayley; Lille; MIDAS; POSSUM; Graf; Frankel; HAQ; Spetzler Martin; House-Brackmann; Lund-Browder; SCOFF; PEWS; NIPS; Padua
Herder; Kellgren Lawrence; Downes; SAPS; MEWS; Bamford; Ashworth; DECAF; Balthazar; NAFLD fibrosis; Westley; Conners; ATRIA; Clichy; HOMA; CLIF; UDI; ROSIER; Figo; Lansky; Neer; Fuhrman; Binet; Wechsler; Kocher; Sokal; KOOS; Montgomery Asberg; Bosniak; Westmead; Truelove and Witts; Ishak; ADOS; Goldmann; PASI; ASQ; NELA; Apfel; Hinchey; EASI; APRI; Outerbridge; Gartland; Pauwels; TRISS; Beighton; Risser; Baux; Fazekas; McIsaac; DAST; Kupperman; Karnofsky; Amsel; Villalta; Braak; Glogau; WOMAC; ASEPSIS; Khorana; Zung; EHRA; ABPI; CEAP; Hoehn and Yahr; Ferriman Gallwey; Clavien Dindo; Mirels; EuroSCORE; Gustilo; Caprini; CTSI; mMRC; DLQI; BASDAI; Maddrey's=maddrey; UPDRS; EDSS
ASCVD; JBS3; SCORE2; FINDRISC; PainDETECT; LANSS; DN4; CPOT; Whooley; IIEF; ICIQ; LogMAR; ETDRS; Schatzker; PECARN; PUQE; Ferriman; Oncotype; MASCC; ISTH; FLIPI; Hasford; KDIGO; Metavir; Rutgeerts; BISAP; LRINEC; CPIS; Fleischner; Agatston; Sgarbossa; HEMORR2HAGES; CHA2DS2VA; SCORAD; Rodnan; BASFI; ASDAS; BVAS; BILAG; SLEDAI; Lequesne; Lysholm; ALSFRS; CRAFFT; PANSS; Tinetti; SNAPPE; Fagerstrom
SINBAD; PLASMIC

Clinical skills | Name a position used to examine or operate on a patient
prone; supine; lithotomy; Trendelenburg=head down; recovery=recovery position; standing; right lateral; left lateral=left lateral decubitus=lateral decubitus=lateral; leaning forward=sitting forward; all fours; sitting; semi recumbent=45 degrees=at 45 degrees; frog leg=frog legged; Fowler's; oblique; squatting; reverse Trendelenburg; beach chair; knee chest=knee elbow; Lloyd-Davies; Sims'; jackknife=kraske; rose
Rose's; Jackson table; park bench; high Fowler's; hands and knees; Wilson frame; sniffing=sniffing the morning air; elbow knee; semi Fowler's; kidney; Lazy lateral; Fowler's modified; exaggerated Sims; left lateral tilt; flank; swimmer's; Durant's
kneeling; low lithotomy; tripod; dorsal recumbent; reclining; Trendelenburg modified; concorde; dorsal lithotomy; gynaecological; Gaskin; McRoberts; Buie
Walcher's; froglike; proned; hemilithotomy; dorsosacral; Orthopnoeic; genupectoral
Galdakao; Valdivia

Clinical skills | Name a type of suture material or knot
silk; nylon=ethilon; Prolene=polypropylene; Vicryl=polyglactin=polyglactin 910; reef knot=square knot=reef; PDS=polydioxanone; catgut; Monocryl=poliglecaprone; steel=stainless steel; continuous; surgeon's knot=surgeons; mattress=vertical mattress=horizontal mattress; interrupted; staple; granny knot=granny; Dexon=polyglycolic acid=pga; vicryl rapide; stratafix=v loc=barbed=barbed suture; Aberdeen knot=aberdeen; polyester=ethibond; Maxon=polyglyconate; chromic catgut; figure of eight; half hitch; Cotton; plain gut; purse string; Duncan loop; Tumble square; slip knot; sliding knot
non absorbable; Tennessee slider; Gore-Tex=ptfe=eptfe; Nicky's knot; linen; Weston knot; Fisherman's; Kangaroo tendon; clinch; SMC knot; silkworm gut; Ti cron; Triclosan coated=vicryl plus; braided; constrictor knot; Roeder knot=roeder; Meltzer; absorbable; Horsehair; Polyamide; monofilament; Polytetrafluoroethylene; novafil=polybutester
Premilene; Monoplus; Monosyn; Safil; Velosorb; vascufil; Ultrabraid; Orthocord; Surgipro; Dermalon; polysorb; fiberwire; surgilon; caprosyn; biosyn; mersilene
polyhydroxybutyrate; glycomer; subcuticular; Assufil; Nurolon; Pronova; Serafit; Monomax; Novosyn; Dafilon
panacryl; tevdek

Clinical skills | Name a type of imaging or scan
ultrasound=uss=us=sonography=sonogram; X-ray=radiograph=plain film=chest x ray=cxr=abdominal x ray=axr=xr=chest radiograph; CT=cat scan=computed tomography=ct head=hrct=ct abdomen=high resolution ct=ct chest=ctkub; MRI=magnetic resonance imaging=mri brain=mri spine=mri head; PET=pet ct; DEXA=dxa=bone densitometry=bone density=bone density scan; echocardiogram=echo=echocardiography=transthoracic echo=tte; angiogram=angiography=coronary angiogram=coronary angiography=dsa=digital subtraction angiography=ctca=ct coronary angiogram=ct angiogram; mammogram=mammography; bone scan=bone scintigraphy; transoesophageal echo=toe=tee; barium swallow=barium meal; doppler=duplex; CT pulmonary angiogram=ctpa; barium enema; endoscopy; fluoroscopy; MRCP; cystoscopy; V/Q scan=ventilation perfusion scan=v q; stress echo; OCT=optical coherence tomography; small bowel follow through; portable X ray; contrast swallow; colour doppler; fMRI=functional mri; DAT scan; thyroid scan; retinal photography; CT colonography=virtual colonoscopy; diffusion weighted MRI; MR venogram; nuchal scan; myocardial perfusion scan; transvaginal ultrasound; MRA; SPECT; hysterosalpingogram=hysterosalpingography=hsg; KUB; intravenous urogram=ivu=ivp; HIDA; ERCP; DMSA; venogram=venography; videofluoroscopy; renogram; MAG3; FAST; B scan; white cell scan; red cell scan; dual energy CT; swept source oct; skeletal survey
molecular breast imaging; cone beam CT; dynamic contrast MRI; tau PET; ventilation scan; contrast enhanced ultrasound; photon counting CT; cardiac MRI; amyloid PET; coronary calcium score; contrast mammography; FLAIR; near infrared spectroscopy; MR elastography; magnetic resonance spectroscopy; choline PET; MRI spectroscopy; susceptibility weighted; perfusion CT; gallium scan; foetal echo; FDG PET; capsule endoscopy; tractography=diffusion tensor imaging=dti; gastric emptying scan; electrical impedance tomography; endoscopic ultrasound=eus; corneal topography; discography; Meckel's scan; MR enterography; intravascular ultrasound; hepatobiliary scan; PSMA PET; octreotide scan; sulphur colloid scan; sestamibi scan; ultrasound biomicroscopy; fluorescein angiography; confocal; Dotatate PET
T tube cholangiogram; CT urogram; CT enterography; thermography; orthopantomogram=opg; ictal SPECT; indocyanine green angiography; MUGA; photoacoustic; scintigraphy; retrograde pyelogram; tomosynthesis; autofluorescence; magnetoencephalography; xerography; elastography=fibroscan; proctography=defecating proctogram; myelogram=myelography; sestamibi; ventriculogram; linogram; sinogram; fistulogram; nephrostogram; cholangiogram; galactography=ductography; lymphoscintigraphy; MIBG; cystogram=micturating cystourethrogram; arthrogram=arthrography
scanogram; cephalogram; bitewing; pyelogram; hysterosonography; vasogram; peritoneogram; pelvimetry; cisternography; dermoscopy; loopogram; percutaneous transhepatic cholangiogram; splenoportogram; lymphangiogram; bronchogram; laryngogram; ductogram; aortogram
dacryocystography; sialogram=sialography

Heart and blood medicines | Name an alpha blocker
tamsulosin; doxazosin; prazosin; alfuzosin; labetalol; carvedilol; terazosin; phentolamine
phenoxybenzamine; urapidil; indoramin; silodosin
naftopidil; tolazoline; moxisylyte=thymoxamine
ketanserin; bunazosin
dapiprazole; trimazosin

Heart and blood medicines | Name a lipid-lowering medicine that isn't a statin
ezetimibe; fenofibrate=fibrate=fibrates; omega 3=fish oil=omega 3 fatty acids=icosapent ethyl=vascepa=omega 3 triglycerides; gemfibrozil; colestyramine=cholestyramine; bezafibrate; nicotinic acid=niacin=vitamin b3; evolocumab=repatha=pcsk9 inhibitor; alirocumab=praluent; inclisiran=leqvio; colesevelam; bempedoic acid=nexletol; orlistat; lomitapide; colestipol; ciprofibrate
mipomersen; clofibrate; colextran; clofibride; etofibrate; simfibrate; pemafibrate; probucol; volanesorsen; acipimox; evinacumab
torcetrapib; lerodalcibep; alipogene tiparvovec; policosanol; meglutol; tiadenol; dextrothyroxine; nicofuranose
gemcabene; plozasiran; olezarsen; obicetrapib; anacetrapib
niceritrol; ronifibrate

Heart and blood medicines | Name a blood pressure medicine that isn't an ACE inhibitor, ARB, beta blocker, calcium channel blocker or diuretic
hydralazine; doxazosin; methyldopa; clonidine; minoxidil; prazosin; moxonidine; aliskiren=renin inhibitor; sodium nitroprusside=nitroprusside=nitropress; glyceryl trinitrate=gtn=nitroglycerin; terazosin; reserpine; guanfacine; phentolamine; fenoldopam; guanethidine; diazoxide
phenoxybenzamine; indoramin; mecamylamine; deserpidine; rescinnamine; trimetaphan; debrisoquine; guanabenz; dihydralazine; aprocitentan; rilmenidine; urapidil
guanazodine; guanoclor; guanoxan; tolonidine; cadralazine; endralazine; pinacidil; ketanserin; methoserpidine
tolazoline; zilebesiran; baxdrostat; pargyline; guanadrel
betanidine=bethanidine; metirosine=metyrosine

Heart and blood medicines | Name a medicine for angina
bisoprolol=beta blocker; aspirin; glyceryl trinitrate=gtn=nitroglycerin=nitrate=nitrates; amlodipine=calcium channel blocker; atorvastatin=statin; isosorbide dinitrate=isdn; clopidogrel; metoprolol; atenolol; isosorbide mononitrate=ismn; propranolol; verapamil; nifedipine
diltiazem; ivabradine; nicorandil; ramipril=ace inhibitor; carvedilol; ranolazine; felodipine; nicardipine
amyl nitrite; timolol; dipyridamole; nadolol; perhexiline; trimetazidine
oxprenolol; acebutolol; bepridil; fasudil
molsidomine; pentaerithrityl tetranitrate

Heart and blood medicines | Name a medicine for heart failure
ramipril=ace inhibitor; bisoprolol=beta blocker; furosemide=loop diuretic=diuretic=diuretics; candesartan=arb=angiotensin receptor blocker; spironolactone=mineralocorticoid receptor antagonist; digoxin; enalapril; lisinopril; sacubitril valsartan=entresto=arni=sacubitril; carvedilol; dapagliflozin=sglt2 inhibitor; metoprolol; losartan; valsartan; captopril; perindopril; empagliflozin
bumetanide; nebivolol; eplerenone; isosorbide dinitrate=nitrate=isosorbide mononitrate; glyceryl trinitrate=gtn; bendroflumethiazide=thiazide; dobutamine; hydralazine; indapamide; torasemide=torsemide; milrinone; ivabradine
trandolapril; metolazone; iron=ferric carboxymaltose=iv iron; amiloride; canagliflozin; nesiritide; finerenone; levosimendan; vericiguat
fosinopril; quinapril; enoximone; tolvaptan; sotagliflozin
istaroxime; omecamtiv mecarbil=omecamtiv

Heart and blood medicines | Name a medicine for pulmonary arterial hypertension
sildenafil=viagra=revatio=pde5 inhibitor; bosentan=endothelin receptor antagonist; tadalafil; nitric oxide=inhaled nitric oxide; epoprostenol=prostacyclin; macitentan=opsumit; iloprost; ambrisentan; nifedipine=calcium channel blocker
amlodipine; diltiazem; selexipag; treprostinil; riociguat
oxygen; warfarin; imatinib; vardenafil
beraprost; sotatercept
ralinepag; sitaxentan=sitaxsentan

Heart and blood medicines | Name a thrombolytic or a medicine that stops bleeding
tranexamic acid=txa; alteplase=tpa=rtpa=tissue plasminogen activator; vitamin K=phytomenadione; streptokinase; tenecteplase; factor VIII=factor 8; fibrinogen concentrate=fibrinogen; prothrombin complex concentrate=pcc=beriplex=octaplex; urokinase; desmopressin=ddavp; reteplase; factor IX=factor 9; fresh frozen plasma=ffp; factor VIIa=novoseven=eptacog alfa=recombinant factor viia; platelets; cryoprecipitate=cryo; protamine=protamine sulfate
aminocaproic acid=epsilon aminocaproic acid; andexanet alfa=andexanet; idarucizumab; emicizumab; terlipressin; anistreplase; adrenaline; vonicog alfa=von willebrand factor; aminomethylbenzoic acid; thrombin; efanesoctocog alfa; plasmin
aprotinin; romiplostim; eltrombopag; prourokinase=saruplase; fibrinolysin; brinase; desmoteplase; etamsylate=ethamsylate
fitusiran; concizumab; lanoteplase; monteplase; avatrombopag
ancrod; carbazochrome

Heart and blood medicines | Name a medicine or supplement for anaemia
ferrous sulfate=ferrous sulphate=iron=iron tablets; folic acid=folate=vitamin b9; hydroxocobalamin=vitamin b12=cobalamin=b12 injection; erythropoietin=epo; ferrous fumarate; ferrous gluconate; cyanocobalamin; iron sucrose=venofer; prednisolone=steroids=corticosteroids; epoetin alfa=epoetin=eprex; hydroxycarbamide=hydroxyurea; darbepoetin alfa=darbepoetin=aranesp; ferric carboxymaltose=ferinject; blood transfusion; polysaccharide iron complex; pyridoxine=vitamin b6; iron dextran=cosmofer; epoetin beta; antithymocyte globulin=atg
ferric derisomaltose=iron isomaltoside=monofer; epoetin zeta; rituximab; sodium feredetate=sodium ironedetate; ferric maltol; methoxy polyethylene glycol epoetin beta=mircera; ciclosporin; eculizumab; luspatercept; roxadustat; vitamin C; copper; sodium ferric gluconate
danazol; lenalidomide; mecobalamin=methylcobalamin; eltrombopag; mitapivat; crizanlizumab; voxelotor; ferumoxytol; vadadustat; daprodustat
molidustat; enarodustat; oxymetholone; iptacopan; ravulizumab; pegcetacoplan
imetelstat; peginesatide

Brain and pain medicines | Name an antidepressant that isn't an SSRI or a tricyclic
venlafaxine=snri; mirtazapine; bupropion=wellbutrin; trazodone; duloxetine=cymbalta; St John's wort=hypericum; ketamine; phenelzine=maoi; moclobemide; agomelatine; desvenlafaxine=pristiq; vortioxetine; tryptophan; selegiline; tranylcypromine; nefazodone; isocarboxazid; reboxetine
milnacipran; esketamine; mianserin; ademetionine=same; oxitriptan=5 htp; lithium; dextromethorphan bupropion=dextromethorphan; quetiapine; tianeptine; brexanolone; vilazodone; levomilnacipran
bifemelane; nomifensine; nialamide; iproniazid; etoperidone; viloxazine; toloxatone; gepirone; zuranolone
flupentixol; pipofezine; pivagabine; medifoxamine; oxaflozane
iproclozide; minaprine

Brain and pain medicines | Name a medicine for Parkinson's disease
levodopa=l dopa=co careldopa=co beneldopa=sinemet=madopar=levodopa carbidopa; amantadine; selegiline; carbidopa; ropinirole; pramipexole; apomorphine; bromocriptine; rasagiline; benserazide; rotigotine; entacapone=stalevo; rivastigmine; cabergoline; pergolide; trihexyphenidyl=benzhexol; procyclidine
orphenadrine; benzatropine=benztropine; safinamide; opicapone; tolcapone; propranolol; clozapine; foslevodopa=foscarbidopa; piribedil; biperiden; pimavanserin; istradefylline
tavapadon; tropatepine; dexetimide; bornaprine; profenamine=ethopropazine; melevodopa; dihydroergocryptine; droxidopa
phenglutarimide; mazaticol; etanautine; zonisamide; lisuride
metixene; budipine

Brain and pain medicines | Name a medicine used in dementia
memantine; donepezil=aricept; rivastigmine=exelon; galantamine=galanthamine; risperidone; aducanumab; donanemab; lecanemab=leqembi; vitamin E; ginkgo biloba=ginkgo; citalopram; haloperidol; quetiapine
brexpiprazole; tacrine; dihydroergotoxine=ergoloid=co dergocrine; piracetam; nimodipine; ipidacrine; huperzine a=huperzine; benzgalantamine
citicoline; cinnarizine; cyclandelate; hydromethylthionine; idebenone; nicergoline
souvenaid; masupirdine; cerebrolysin
blarcamesine; vincamine

Brain and pain medicines | Name a stimulant or an ADHD medicine
caffeine; methylphenidate=ritalin=concerta; dexamfetamine=dexamphetamine=dextroamphetamine; amphetamine=adderall=amfetamine; modafinil; lisdexamfetamine=vyvanse=elvanse=lisdexamphetamine; atomoxetine=strattera; cocaine; methamphetamine=metamfetamine; clonidine; bupropion; guanfacine=intuniv; nicotine; MDMA=ecstasy; ephedrine; armodafinil
pitolisant; solriamfetol; viloxazine; dexmethylphenidate; strychnine; cathinone=khat; pseudoephedrine; phentermine; theophylline; mephedrone
desipramine; mesocarb; adrafinil; serdexmethylphenidate; centanafadine; fenethylline=fenetylline=captagon; pemoline
doxapram; fencamfamin; pipradrol; prolintane
fenozolone; amfetaminil

Brain and pain medicines | Name a sleeping tablet or sedative
melatonin; zolpidem=ambien=stilnox; diazepam; temazepam; zopiclone; midazolam; lorazepam; diphenhydramine; promethazine; nitrazepam; chloral hydrate; propofol; alprazolam; clonazepam; amitriptyline; phenobarbital=phenobarbitone; mirtazapine; eszopiclone=lunesta; triazolam; doxylamine; oxazepam; dexmedetomidine; zaleplon; loprazolam; lormetazepam; ketamine; valerian; barbiturates; pentobarbital=pentobarbitone; flunitrazepam=rohypnol; trazodone; quetiapine; hydroxyzine; doxepin; buspirone; secobarbital=quinalbarbitone; chlordiazepoxide; amobarbital=amylobarbitone; flurazepam; ramelteon; daridorexant; suvorexant=belsomra
clobazam; estazolam; clomethiazole=clormethiazole; bromide=potassium bromide; sodium oxybate=ghb; clonidine; haloperidol; thiopental; olanzapine; chlorpromazine; ethyl loflazepate; xylazine; hyoscine; carisoprodol; cyproheptadine; methaqualone; meprobamate; paraldehyde; barbital; prazepam; medazepam; clorazepate; etizolam; bromazepam; remimazolam; butobarbital=butobarbitone; glutethimide; brotizolam; quazepam; tasimelteon; lemborexant
adinazolam; alimemazine; levomepromazine; tasipimidine; valnoctamide; niaprazine; dichloralphenazone; allobarbital; vinylbital; talbutal; aprobarbital; hexobarbital; heptabarbital; cyclobarbital; pyrithyldione; methyprylon; carbromal; propiomazine; medetomidine; dimdazenil; nimetazepam; doxefazepam; cinolazepam
tetrazepam; phenazepam; climazolam; mexazolam; bentazepam; tofisopam; cloxazolam; clotiazepam; fludiazepam; nordazepam; camazepam; pinazepam; halazepam; ketazolam
ethchlorvynol; triclofos

Brain and pain medicines | Name a triptan or another specific migraine attack medicine
sumatriptan=imigran=imitrex; rizatriptan=maxalt; zolmitriptan=zomig; ergotamine=cafergot; eletriptan; naratriptan
frovatriptan; almotriptan; ubrogepant; rimegepant
dihydroergotamine; zavegepant; lasmiditan
isometheptene; ergometrine
avitriptan; donitriptan

Brain and pain medicines | Name a medicine for muscle spasm or spasticity
diazepam=benzodiazepine; baclofen; botulinum toxin=botox; dantrolene; tizanidine; methocarbamol; gabapentin; clonazepam; carisoprodol; cyclobenzaprine; orphenadrine; cannabis extract=sativex=nabiximols=cannabis; quinine; lorazepam
clonidine; pregabalin; hyoscine; metaxalone; chlorzoxazone; magnesium; phenol; guaifenesin; levetiracetam; meprobamate
phenprobamate; mephenesin; pridinol; tetrazepam; eperisone; thiocolchicoside; tolperisone
mexiletine; febarbamate; arbaclofen; chlormezanone
styramate; phenyramidol

Brain and pain medicines | Name a medicine used for nerve pain
gabapentin; amitriptyline=tricyclic; pregabalin; tramadol; carbamazepine; duloxetine; morphine=opioid=opioids; lidocaine=lidocaine patch=lignocaine=lidocaine plaster; oxycodone; capsaicin; venlafaxine; nortriptyline; botulinum toxin=botox; methadone; ketamine; sodium valproate
buprenorphine; clonazepam; phenytoin; lamotrigine; topiramate; imipramine; oxcarbazepine; desipramine; tapentadol; cannabis extract=nabiximols=sativex=cannabis; alpha lipoic acid
clonidine; baclofen; clomipramine; levetiracetam; mexiletine; mirogabalin; lacosamide
qutenza; dosulepin; nabilone; milnacipran
ziconotide; suzetrigine

Brain and pain medicines | Name a medicine for multiple sclerosis
interferon beta=beta interferon=interferon beta 1a=interferon beta 1b=avonex=rebif=betaferon=interferon; methylprednisolone=steroids=corticosteroids; baclofen; glatiramer acetate=glatiramer=copaxone; natalizumab=tysabri; fingolimod=gilenya; ocrelizumab=ocrevus; dimethyl fumarate=tecfidera; alemtuzumab=lemtrada; ofatumumab; cladribine; teriflunomide; cannabis extract=nabiximols=sativex; peginterferon beta 1a=peginterferon beta=plegridy; gabapentin
modafinil; prednisolone; rituximab; amantadine; mitoxantrone=mitozantrone; tizanidine; diroximel fumarate; fampridine=dalfampridine; ponesimod; ozanimod; siponimod
botulinum toxin=botox; immunoglobulin=ivig; methotrexate; corticotropin=acth; cyclophosphamide; azathioprine; monomethyl fumarate; dantrolene
oxybutynin; daclizumab; laquinimod; tolebrutinib; ublituximab
tegomil fumarate; evobrutinib

Brain and pain medicines | Name a medicine used to treat addiction or dependence
nicotine=nicotine replacement=nicotine patch=nicotine gum=nrt; methadone; buprenorphine=subutex=suboxone; varenicline=champix=chantix; diazepam; naltrexone; bupropion=zyban; disulfiram=antabuse; chlordiazepoxide; acamprosate=campral; naloxone; thiamine=pabrinex; lofexidine; diamorphine=heroin
gabapentin; lorazepam; clonidine; baclofen; topiramate; oxazepam; cytisine=cytisinicline; nalmefene; morphine=slow release oral morphine; n acetylcysteine
phenobarbital; carbamazepine; hydromorphone; sodium oxybate; ibogaine; ondansetron; levacetylmethadol=laam
nortriptyline; dihydrocodeine; clomethiazole; levomethadone
ondelopran; calcium carbimide

Brain and pain medicines | Name a medicine for vertigo or motion sickness
hyoscine=scopolamine=hyoscine hydrobromide=kwells; betahistine=serc; prochlorperazine=stemetil; cyclizine; promethazine=phenergan; dimenhydrinate=dramamine; meclozine=meclizine; cinnarizine=stugeron; diazepam; lorazepam; diphenhydramine; metoclopramide; ondansetron
ginger; domperidone; chlorphenamine=chlorpheniramine; droperidol; cinnarizine dimenhydrinate; flunarizine; bendroflumethiazide=diuretic; ephedrine
clonazepam; gentamicin; methylprednisolone; piracetam; hydroxyzine; doxylamine
trimethobenzamide; dexamfetamine; buclizine
tradipitant; acetylleucine

Infection medicines | Name a carbapenem, monobactam or beta-lactamase inhibitor
clavulanic acid=clavulanate; imipenem; meropenem; tazobactam; aztreonam; ertapenem; sulbactam; avibactam; doripenem; relebactam
biapenem; vaborbactam; durlobactam; panipenem; tebipenem; faropenem
taniborbactam; nacubactam; carumonam; enmetazobactam
ritipenem; lenapenem
zidebactam; tigemonam

Infection medicines | Name an antibiotic that can treat MRSA
vancomycin=glycopeptide; doxycycline; clindamycin; linezolid; daptomycin; teicoplanin; co trimoxazole=trimethoprim sulfamethoxazole=bactrim=septrin; fusidic acid=sodium fusidate=fucidin; trimethoprim; rifampicin=rifampin; mupirocin=bactroban; tetracycline; gentamicin; minocycline
oritavancin; dalbavancin; ceftobiprole; tedizolid; ceftaroline; tigecycline; chloramphenicol; moxifloxacin; fosfomycin
retapamulin; omadacycline; pristinamycin; lefamulin; delafloxacin; quinupristin dalfopristin=quinupristin=synercid; telavancin
levonadifloxacin; contezolid; nemonoxacin; eravacycline
iclaprim; ozenoxacin

Infection medicines | Name an antibiotic used for urinary tract infections
trimethoprim; nitrofurantoin; co amoxiclav=amoxicillin clavulanate=augmentin; amoxicillin; ciprofloxacin; cefalexin=cephalexin; co trimoxazole=trimethoprim sulfamethoxazole=bactrim=septrin; ampicillin; gentamicin; ceftriaxone; levofloxacin; fosfomycin; pivmecillinam; doxycycline; amikacin; cefotaxime; ofloxacin; piperacillin tazobactam=piperacillin=tazocin; cefuroxime; tobramycin; meropenem
cefaclor; methenamine=methenamine hippurate=hexamine; ceftazidime; norfloxacin; cefixime; aztreonam; cefadroxil; temocillin; cefradine; ertapenem; mandelic acid; nalidixic acid; pipemidic acid; imipenem
colistin; sulfadiazine; cefepime; ceftazidime avibactam; nitroxoline; cefiderocol; cefpodoxime; plazomicin; sulopenem; gepotidacin
ceftibuten; prulifloxacin; ceftolozane; furazidin; sulfamethizole; mecillinam
nifurtoinol; cinoxacin

Infection medicines | Name an antimalarial
quinine; doxycycline; chloroquine; hydroxychloroquine; mefloquine=lariam; artesunate; primaquine; atovaquone; proguanil=malarone; clindamycin; artemether=riamet=coartem; lumefantrine; artemisinin; quinidine
pyrimethamine=fansidar; sulfadoxine; piperaquine; halofantrine; amodiaquine; tafenoquine; tetracycline; azithromycin; dapsone; sulfadiazine
mepacrine=quinacrine; chlorproguanil; ganaplacide; cycloguanil; artemotil=arteether; pyronaridine; dihydroartemisinin=artenimol
fosmidomycin; ferroquine; bulaquine; pamaquine
arterolane; cipargamin

Infection medicines | Name an anthelmintic (worming medicine)
mebendazole=vermox; ivermectin; albendazole; praziquantel; piperazine; pyrantel; niclosamide; levamisole; tiabendazole=thiabendazole; nitazoxanide; triclabendazole; diethylcarbamazine; doxycycline
suramin; pyrvinium=pyrvinium pamoate=viprynium; oxantel; bithionol; metrifonate=trichlorfon; fenbendazole; flubendazole; moxidectin; oxamniquine
dichlorophen; stibophen; ciclobendazole; tribendimidine; arpraziquantel; emodepside
hycanthone; santonin; oxfendazole; desaspidin
bephenium; niridazole

Infection medicines | Name a medicine for a protozoal infection that isn't malaria
metronidazole=flagyl; co trimoxazole=trimethoprim sulfamethoxazole; tinidazole; pentamidine; amphotericin B=ambisome; sodium stibogluconate=antimony; clindamycin; pyrimethamine; sulfadiazine; atovaquone; nitazoxanide; paromomycin; miltefosine; quinine; azithromycin; albendazole; dapsone; suramin; diloxanide=diloxanide furoate; nifurtimox; benznidazole
spiramycin; secnidazole; eflornithine; melarsoprol; leucovorin=folinic acid; doxycycline; ketoconazole; chlorhexidine; fluconazole; itraconazole; primaquine; emetine; mepacrine=quinacrine; furazolidone
propamidine; trimetrexate; fumagillin; clioquinol; dehydroemetine; nimorazole; iodoquinol=diiodohydroxyquinoline; ornidazole; meglumine antimoniate=meglumine antimonate; fexinidazole
tilbroquinol; satranidazole; azanidazole; teclozan; clefamide; polyhexanide=phmb
acoziborole; etofamide

Infection medicines | Name a sulfonamide or another antifolate anti-infective
sulfamethoxazole=co trimoxazole=bactrim=septrin; trimethoprim; dapsone; pyrimethamine; sulfadiazine; silver sulfadiazine=flamazine; sulfasalazine; proguanil; sulfadoxine=fansidar; sulfacetamide; sulfanilamide; sulfadimidine=sulfamethazine; trimetrexate; sulfafurazole=sulfisoxazole; sulfapyridine; sulfamethizole
sulfathiazole; sulfametoxydiazine=sulfameter; sulfamoxole; mafenide; sulfaphenazole; sulfamerazine; sulfamethoxypyridazine; sulfadimethoxine; sulfalene; sulfaguanidine; iclaprim
succinylsulfathiazole; sulfamazon; sulfametomidine; cycloguanil; tetroxoprim; phthalylsulfathiazole; sulfathiourea; sulfaisodimidine
prontosil; ormetoprim; baquiloprim; sulfachlorpyridazine; chlorproguanil
sulfaperin; brodimoprim

Infection medicines | Name a medicine for head lice, scabies or threadworm
permethrin; malathion; mebendazole; ivermectin; dimeticone=dimethicone=hedrin; benzyl benzoate; albendazole; piperazine; pyrethrins=pyrethrum=pyrethrin; pyrantel; crotamiton=eurax
sulfur=sulphur=precipitated sulfur; isopropyl myristate; lindane=gamma benzene hexachloride; carbaryl; spinosad; phenothrin; tea tree oil
benzyl alcohol; levamisole; piperonyl butoxide; cyclomethicone; moxidectin
tiabendazole; pyrvinium; bioallethrin
monosulfiram; abametapir

Infection medicines | Name an antiseptic or disinfectant
alcohol=ethanol=isopropyl alcohol=surgical spirit; iodine=povidone iodine=betadine; chlorhexidine=hibiscrub; bleach=sodium hypochlorite=hypochlorite=milton=chlorine; hydrogen peroxide=peroxide; silver sulfadiazine=silver=silver nitrate; soap; potassium permanganate; benzalkonium chloride; triclosan; Dettol=chloroxylenol; cetrimide; tea tree oil; honey; crystal violet=gentian violet; acetic acid=vinegar; boric acid; phenol=carbolic acid; TCP
formaldehyde=formalin; cetylpyridinium chloride=cetylpyridinium; glutaraldehyde; polyhexanide=phmb=polyhexamethylene biguanide; octenidine; hexachlorophene; brilliant green; chlorine dioxide; ozone; ethylene oxide; hypochlorous acid; mandelic acid; peracetic acid
ortho phthalaldehyde=opa; benzoyl peroxide; cresol=lysol; sodium dichloroisocyanurate; thiomersal=thimerosal; benzethonium chloride; thymol; merbromin=mercurochrome; proflavine
taurolidine; acriflavine; dibromopropamidine=propamidine=brolene; hexamidine; dequalinium; hexetidine
picloxydine; ethacridine

Hormone, gut and lung medicines | Name a laxative
senna; lactulose; macrogol=movicol=laxido=polyethylene glycol=peg=miralax; docusate=docusate sodium; ispaghula husk=ispaghula=psyllium=fybogel=metamucil; bisacodyl=dulcolax; bran=fibre; prune juice=prunes; phosphate enema=sodium phosphate=fleet enema; magnesium hydroxide=milk of magnesia; magnesium sulfate=epsom salts; glycerol=glycerin=glycerine suppository=glycerol suppository; sodium picosulfate=picolax; liquid paraffin=paraffin oil=mineral oil; arachis oil=peanut oil; castor oil; sodium citrate=microlax; magnesium citrate; dantron=co danthramer=danthron; sorbitol; methylcellulose
sterculia=normacol; lubiprostone; methylnaltrexone; naloxegol; prucalopride; linaclotide; wheat fibre=triticum; magnesium oxide; sodium sulfate; figs; magnesium carbonate; magnesium peroxide; aloe=aloes; sodium tartrate; rhubarb
naloxone; linseed=flaxseed; mannitol; polycarbophil=calcium polycarbophil; cascara; phenolphthalein; sodium lauryl sulfoacetate; tenapanor; tegaserod; naldemedine; plecanatide
jalap; frangula; pentaerithrityl; ethulose; alvimopan; lactitol; elobixibat
bisoxatin; oxyphenisatine

Hormone, gut and lung medicines | Name a medicine for heartburn or ulcers that isn't a proton pump inhibitor
gaviscon=alginate=sodium alginate=alginic acid; ranitidine=zantac; calcium carbonate=rennie=tums; magnesium hydroxide=milk of magnesia; aluminium hydroxide; cimetidine; famotidine; sodium bicarbonate=baking soda; bismuth=bismuth subsalicylate=pepto bismol=bismuth subcitrate; amoxicillin; clarithromycin; misoprostol; metoclopramide; sucralfate; nizatidine; peppermint oil; magnesium carbonate; magnesium trisilicate=magnesium silicate; co magaldrox=maalox=mylanta; tetracycline; metronidazole
domperidone; simeticone=simethicone; hydrotalcite; vonoprazan; magnesium oxide; aluminium phosphate; magnesium peroxide; calcium silicate; aluminium glycinate; ranitidine bismuth citrate; roxatidine; lafutidine; tegoprazan; pirenzepine
sulglicotide; irsogladine; gefarnate; teprenone=geranylgeranylacetone; niperotidine; fexuprazan; enprostil; magaldrate; carbenoxolone; rebamipide
acetoxolone; zolimidine; keverprazan; zastaprazan; almasilate; almagate
troxipide; proglumide

Hormone, gut and lung medicines | Name a medicine for inflammatory bowel disease
mesalazine=mesalamine=5 asa=aminosalicylate=pentasa=asacol; infliximab=remicade=anti tnf; prednisolone=steroids=corticosteroids=prednisone; mercaptopurine=6 mercaptopurine=6mp; methotrexate; hydrocortisone; adalimumab=humira; azathioprine; budesonide; sulfasalazine=sulphasalazine; tofacitinib=jak inhibitor; ciclosporin=cyclosporine; methylprednisolone; ustekinumab=stelara; vedolizumab; golimumab
beclometasone; metronidazole; ciprofloxacin; tacrolimus; natalizumab; risankizumab; filgotinib; upadacitinib; olsalazine; balsalazide
certolizumab=certolizumab pegol; mirikizumab; ozanimod; enteral nutrition=exclusive enteral nutrition; thalidomide; loperamide; mycophenolate
colestyramine=cholestyramine; rifaximin; guselkumab; etrasimod
darvadstrocel; tioguanine=thioguanine

Hormone, gut and lung medicines | Name a medicine for diarrhoea
oral rehydration salts=dioralyte=ors=oral rehydration solution; loperamide=imodium; codeine=codeine phosphate; bismuth subsalicylate=pepto bismol=bismuth; metronidazole; ciprofloxacin; kaolin=kaolin and morphine; probiotics; diphenoxylate=lomotil=co phenotrope; vancomycin; azithromycin; octreotide; colestyramine=cholestyramine; racecadotril; activated charcoal=charcoal; zinc; opium tincture=opium; morphine; prednisolone
pancreatin=creon; budesonide; rifaximin; mesalazine; hyoscine butylbromide; eluxadoline; fidaxomicin; tannin albuminate=tannic acid; pectin; clonidine; ispaghula husk=ispaghula=psyllium; ondansetron; diosmectite=smectite
telotristat=telotristat ethyl; methylcellulose; dihydrocodeine; saccharomyces boulardii; bezlotoxumab; colestipol; colesevelam; attapulgite; difenoxin
ceratonia; teduglutide; nitazoxanide; alosetron; lanreotide
crofelemer; nifuroxazide

Hormone, gut and lung medicines | Name an SGLT2 inhibitor or gliptin
sitagliptin=januvia; empagliflozin=jardiance; dapagliflozin=forxiga; canagliflozin=invokana; linagliptin=trajenta; ertugliflozin; vildagliptin; alogliptin; saxagliptin; bexagliflozin; sotagliflozin
teneligliptin; tofogliflozin; gemigliptin; ipragliflozin; evogliptin; anagliptin; luseogliflozin
remogliflozin; velagliflozin; enavogliflozin; omarigliptin; trelagliptin
henagliflozin; janagliflozin; retagliptin
gosogliptin; cofrogliptin

Hormone, gut and lung medicines | Name a GLP-1 medicine or another medicine for weight loss
liraglutide=victoza=saxenda; tirzepatide=mounjaro=zepbound; semaglutide=ozempic=wegovy=rybelsus; orlistat=xenical=alli; exenatide=byetta; dulaglutide=trulicity; metformin; naltrexone bupropion=mysimba=contrave=naltrexone=bupropion; phentermine=adipex; lixisenatide; amphetamine=amfetamine; topiramate=qsymia; sibutramine; fenfluramine; rimonabant; lorcaserin
retatrutide; orforglipron; setmelanotide; albiglutide; dinitrophenol=dnp; ephedrine; methylcellulose; dapagliflozin; efpeglenatide; pramlintide; cagrilintide
cathine; dexfenfluramine; metreleptin; benzphetamine; phendimetrazine; diethylpropion=amfepramone; maridebart cafraglutide=maritide=maridebart; survodutide
dexamfetamine; ecnoglutide; mazdutide; taspoglutide; benfluorex
beinaglutide; mazindol

Hormone, gut and lung medicines | Name a sulfonylurea or meglitinide
gliclazide=diamicron; glibenclamide=glyburide; glipizide; glimepiride=amaryl; repaglinide; tolbutamide
chlorpropamide; nateglinide; gliquidone; tolazamide
carbutamide; mitiglinide; acetohexamide
glisoxepide; glibornuride
glymidine; metahexamide

Hormone, gut and lung medicines | Name an insulin, by name, brand or type
insulin glargine=glargine=lantus=toujeo=basaglar=abasaglar=semglee; insulin aspart=aspart=novorapid=novolog=fiasp=trurapi; long acting; short acting; rapid acting; insulin lispro=lispro=humalog=lyumjev=admelog; insulin degludec=degludec=tresiba; soluble=regular=neutral=human actrapid=actrapid=humulin s=humulin r=novolin r; biphasic=mixed=premixed=novomix=novomix 30=humalog mix=humalog mix 25=humulin m3=mixtard; isophane=nph=intermediate acting=humulin i=humulin n=insulatard=protaphane=novolin n; insulin glulisine=glulisine=apidra; insulin detemir=detemir=levemir
insulin human=human; ultra long acting; ultra rapid acting; bovine=beef=cow=hypurin bovine; porcine=pork=pig=hypurin porcine; soliqua=suliqua=insulin glargine lixisenatide; xultophy=insulin degludec liraglutide
ryzodeg; lente=insulin zinc suspension; basal; inhaled=afrezza=exubera; bolus
protamine zinc=pzi; insulin icodec=icodec=awiqli; ultralente
semilente; insulin efsitora=efsitora

Hormone, gut and lung medicines | Name a bisphosphonate or another medicine for osteoporosis
vitamin D=colecalciferol=cholecalciferol; calcium=calcium carbonate; alendronic acid=alendronate=fosamax; zoledronic acid=zoledronate=zometa=aclasta; risedronate=risedronic acid=risedronate sodium=actonel; ibandronate=ibandronic acid=bonviva=boniva; denosumab=prolia; oestrogen=estradiol=hrt=estrogen; pamidronate=pamidronic acid=disodium pamidronate; raloxifene=evista; teriparatide=forteo=forsteo; testosterone; strontium ranelate=strontium; etidronate=etidronic acid
clodronate=clodronic acid=sodium clodronate; calcitonin; calcitriol; romosozumab=evenity; sodium fluoride=fluoride; menatetrenone=vitamin k2; parathyroid hormone; neridronate=neridronic acid; tiludronate=tiludronic acid
minodronate=minodronic acid; nandrolone; alfacalcidol; bazedoxifene; tibolone; abaloparatide
odanacatib; eldecalcitol; incadronate; lasofoxifene
olpadronate; ipriflavone

Hormone, gut and lung medicines | Name a medicine for gout
colchicine; allopurinol; prednisolone=steroids=prednisone=corticosteroids; naproxen=nsaid=nsaids; indometacin=indomethacin; febuxostat; ibuprofen; diclofenac; probenecid; etoricoxib; rasburicase=urate oxidase; methylprednisolone; triamcinolone; celecoxib; meloxicam; anakinra; lesinurad; canakinumab; sulfinpyrazone=sulphinpyrazone; benzbromarone; pegloticase; vitamin c
aspirin; mefenamic acid; dexamethasone; hydrocortisone; ACTH; losartan; ketorolac; fenofibrate; phenylbutazone; sulindac; flurbiprofen; etodolac; ketoprofen; piroxicam; diflunisal; dotinurad
fenoprofen; oxaprozin; acemetacin; tenoxicam; nabumetone; parecoxib; verinurad; oxypurinol; topiroxostat; rilonacept; cinchophen
lumiracoxib; loxoprofen; dexibuprofen; tolmetin; dexketoprofen; aceclofenac; lornoxicam
isobromindione; tisopurine

Hormone, gut and lung medicines | Name a hormonal contraceptive, its brand or its active ingredient
levonorgestrel=mirena=levonelle=plan b=microgynon=norlevo=rigevidon=kyleena=jaydess; ethinylestradiol=ethinyl estradiol=combined pill=combined oral contraceptive=oestrogen; progestogen only pill=mini pill=progesterone only pill=progestogen=progestin; etonogestrel=nexplanon=implanon=implant; medroxyprogesterone=depo provera=depo=medroxyprogesterone acetate; norethisterone=norethindrone; desogestrel=cerazette=marvelon; patch=evra; NuvaRing=vaginal ring; hormonal coil=intrauterine system=ius; drospirenone=yasmin=slynd; ulipristal=ellaone=ulipristal acetate; gestodene=femodene; estradiol=zoely
cyproterone=dianette=co cyprindiol=cyproterone acetate; nomegestrol=nomegestrol acetate; norgestrel; mestranol; dienogest=qlaira; norelgestromin; norgestimate=cilest; estradiol valerate; estradiol cypionate
mifepristone; segesterone=segesterone acetate; hydroxyprogesterone caproate; megestrol; etynodiol=ethynodiol diacetate=etynodiol diacetate; norethisterone enantate=noristerat; estetrol
ormeloxifene; chlormadinone; norethynodrel; lynestrenol
norgestrienone; quingestanol

Hormone, gut and lung medicines | Name a medicine that acts on the thyroid
levothyroxine=thyroxine=t4; carbimazole; radioiodine=radioactive iodine=iodine 131=radio iodine; propranolol=beta blocker; liothyronine=t3; propylthiouracil=ptu; lithium; potassium iodide=lugols iodine=iodine=iodide=lugols solution; amiodarone; methimazole=thiamazole; desiccated thyroid=armour thyroid=thyroid extract; potassium perchlorate=perchlorate
thyrotropin alfa=thyrogen; dexamethasone=steroids=hydrocortisone=prednisolone; selenium; protirelin=trh; sorafenib; colestyramine=cholestyramine; teprotumumab
lenvatinib; dextrothyroxine; methylthiouracil; benzylthiouracil; resmetirom
liotrix; cabozantinib; vandetanib
tiratricol; diiodotyrosine

Hormone, gut and lung medicines | Name a medicine for an overactive bladder
oxybutynin; tolterodine; mirabegron=betmiga=myrbetriq; solifenacin=vesicare; botulinum toxin=botox; darifenacin; fesoterodine; trospium; desmopressin; propiverine
propantheline; flavoxate; vibegron; oestrogen=vaginal oestrogen=estradiol; capsaicin; imipramine
duloxetine; hyoscyamine; dicycloverine=dicyclomine; imidafenacin
resiniferatoxin; terodiline
emepronium; meladrazine

Hormone, gut and lung medicines | Name a medicine for an enlarged prostate or erectile dysfunction
sildenafil=viagra; finasteride=proscar; tamsulosin=flomax=flomaxtra; tadalafil=cialis; dutasteride=avodart; doxazosin; alprostadil=caverject=muse=vitaros; vardenafil=levitra; terazosin; alfuzosin; saw palmetto=serenoa repens; testosterone; prazosin; oxybutynin
papaverine; solifenacin; indoramin; avanafil; silodosin; beta sitosterol; pygeum=prunus africana; yohimbine; apomorphine
phentolamine; bethanechol; moxisylyte; aviptadil; mirodenafil; udenafil
naftopidil; mirabegron; tolterodine; fexapotide
mepartricin; lodenafil

Hormone, gut and lung medicines | Name a sex hormone, or a medicine that blocks one
testosterone; oestrogen=estradiol=oestradiol; progesterone; tamoxifen; cyproterone=cyproterone acetate; finasteride; letrozole; anastrozole; raloxifene; medroxyprogesterone; bicalutamide; goserelin=zoladex; spironolactone; levonorgestrel; mifepristone; clomifene=clomiphene; leuprorelin=leuprolide=prostap=lupron; danazol; dutasteride; norethisterone=norethindrone; exemestane; flutamide; fulvestrant; ethinylestradiol; ulipristal; tibolone; conjugated oestrogens=premarin; estrone=oestrone; stanozolol; nandrolone; estriol=oestriol; stilboestrol=diethylstilbestrol; drospirenone; enzalutamide; abiraterone
oxandrolone; megestrol; nafarelin; histrelin; darolutamide; relugolix; etonogestrel; desogestrel; toremifene; apalutamide; dydrogesterone; degarelix; buserelin; triptorelin; prasterone=dhea; androstanolone=dihydrotestosterone; trenbolone; hydroxyprogesterone; methyltestosterone; norgestrel; aminoglutethimide; ospemifene; bazedoxifene; elacestrant; elagolix; nilutamide
dienestrol; fluoxymesterone; lasofoxifene; ganirelix; cetrorelix; formestane; vorozole; medrogestone; gestonorone; allylestrenol; chlormadinone; nomegestrol; norgestimate; gestodene; dienogest; estetrol; oxymetholone; mesterolone
cyclofenil; ethisterone; camizestrant; metandienone; clascoterone; promestriene; mestranol; fosfestrol; abarelix; etynodiol; lynestrenol
gestrinone; linzagolix

Hormone, gut and lung medicines | Name a glaucoma medicine
latanoprost=xalatan=prostaglandin analogue; timolol; pilocarpine; acetazolamide=diamox; bimatoprost=lumigan; brimonidine=alphagan; travoprost; dorzolamide=trusopt=cosopt; mannitol; apraclonidine; betaxolol; tafluprost; brinzolamide=azopt; adrenaline=epinephrine; glycerol=glycerin; clonidine
metipranolol; carbachol; netarsudil; carteolol; levobunolol; physostigmine; isosorbide; neostigmine; latanoprostene bunod=latanoprostene; omidenepag; ripasudil
aceclidine; guanethidine; diclofenamide=dichlorphenamide; methazolamide; ecothiopate=echothiophate; unoprostone; dipivefrine
fluostigmine=isoflurophate; paraoxon; sepetaprost; dapiprazole
demecarium; befunolol

Hormone, gut and lung medicines | Name an asthma or COPD medicine you swallow or inject
prednisolone=steroids=prednisone=oral steroids; montelukast=singulair=leukotriene receptor antagonist; magnesium sulfate=magnesium; hydrocortisone; theophylline=uniphyllin; omalizumab=xolair; aminophylline; azithromycin; methylprednisolone; zafirlukast; carbocisteine=carbocysteine; roflumilast=daxas; dupilumab=dupixent; benralizumab=fasenra; mepolizumab=nucala; adrenaline=epinephrine
n acetylcysteine=acetylcysteine; dexamethasone; amoxicillin; doxycycline; ketotifen; erdosteine; zileuton; reslizumab; tezepelumab=tezspire; ketamine; methotrexate
ephedrine; salbutamol; terbutaline; oxtriphylline=choline theophyllinate; mecysteine; bambuterol; doxofylline; pranlukast
doxapram; dyphylline=diprophylline; bromhexine; orciprenaline=metaproterenol; ambroxol
enprofylline; depemokimab

Hormone, gut and lung medicines | Name a cough or cold medicine ingredient
ibuprofen; codeine; paracetamol=acetaminophen; pseudoephedrine=sudafed; dextromethorphan; honey; menthol; diphenhydramine; phenylephrine; guaifenesin=guaiphenesin; chlorphenamine=chlorpheniramine=piriton; pholcodine; vitamin C=ascorbic acid; caffeine; zinc; aspirin; glycerol=glycerin; ephedrine; promethazine; carbocisteine; bromhexine; oxymetazoline; xylometazoline=otrivine; eucalyptus=eucalyptus oil; ivy leaf=ivy
citric acid; n acetylcysteine=acetylcysteine; ammonium chloride; camphor; ipecacuanha=ipecac; echinacea; benzocaine; ipratropium; doxylamine; dihydrocodeine; flurbiprofen=strefen; brompheniramine; benzonatate; triprolidine; ambroxol; thyme; lidocaine; liquorice
creosote; hydrocodone; tolu=tolu balsam; dichlorobenzyl alcohol; pelargonium; terpin hydrate; squill; phenylpropanolamine; amylmetacresol=strepsils; dextrorphan; noscapine; butamirate; levodropropizine
hexylresorcinol; cetylpyridinium; dexbrompheniramine; erdosteine; mecysteine; benzydamine; naphazoline; cloperastine
pentoxyverine=carbetapentane; tramazoline

Cancer and immune medicines | Name a hormone treatment for cancer
anastrozole=aromatase inhibitor; tamoxifen; letrozole; bicalutamide; exemestane; goserelin=zoladex; prednisolone=dexamethasone; leuprorelin=leuprolide=prostap=lupron; enzalutamide; abiraterone; megestrol; fulvestrant; cyproterone=cyproterone acetate; raloxifene; medroxyprogesterone; stilboestrol=diethylstilbestrol; octreotide
flutamide; lanreotide; apalutamide; toremifene; degarelix; triptorelin; ketoconazole; levothyroxine; polyestradiol phosphate; ethinylestradiol; aminoglutethimide; relugolix
abarelix; vorozole; formestane; nilutamide; histrelin; buserelin; elacestrant; darolutamide
pasireotide; mitotane; estramustine; imlunestrant; camizestrant
fosfestrol; gestonorone

Cancer and immune medicines | Name a biologic or tablet for psoriasis
methotrexate; ciclosporin=cyclosporine; adalimumab=humira; infliximab; etanercept; ustekinumab=stelara; secukinumab=cosentyx; acitretin; risankizumab=skyrizi; guselkumab=tremfya; ixekizumab=taltz; apremilast=otezla; dimethyl fumarate=fumaric acid esters; hydroxycarbamide=hydroxyurea; leflunomide
tofacitinib; upadacitinib; etretinate; golimumab; deucravacitinib; certolizumab=certolizumab pegol; tildrakizumab; bimekizumab; brodalumab; azathioprine
isotretinoin; sulfasalazine; mycophenolate; methoxsalen=psoralen; abatacept; alefacept; spesolimab
tioguanine; icotrokinra; briakinumab; efalizumab
netakimab; piclidenoson

Cancer and immune medicines | Name a cream or medicine used on or for the skin
hydrocortisone=steroid=topical steroid; benzoyl peroxide; emollient=moisturiser=e45=emollients=aqueous cream; clotrimazole; salicylic acid; fusidic acid=fucidin; tretinoin; permethrin; tacrolimus=protopic; isotretinoin=roaccutane; betamethasone=betnovate; adapalene=differin; aciclovir; clobetasol=dermovate; coal tar=tar; fluorouracil=efudix=5 fluorouracil; zinc oxide=zinc; silver sulfadiazine; azelaic acid; urea; doxycycline; erythromycin; metronidazole; clindamycin; calamine; ketoconazole; miconazole; terbinafine; imiquimod=aldara; mometasone; mupirocin; pimecrolimus=elidel; lymecycline; clobetasone=eumovate; calcipotriol=dovonex=calcipotriene=dovobet=vitamin d analogue; petroleum jelly=vaseline=soft paraffin=white soft paraffin; lactic acid
selenium sulfide; ammonium lactate; lidocaine; capsaicin; spironolactone; ivermectin; betaine; hydroquinone; minoxidil; diclofenac=solaraze; chlorhexidine; malathion; calcitriol; nystatin; brimonidine; acitretin; podophyllotoxin; eflornithine; dupilumab; ruxolitinib; crisaborole; glycopyrronium; crotamiton; tazarotene; dithranol=anthralin; silver nitrate; aluminium chloride; sulfur=sulphur
glycolic acid; colloidal oatmeal; kojic acid; methyl aminolevulinate=aminolevulinic acid; potassium permanganate; birch triterpenes; minocycline; triamcinolone; dapsone; fluticasone; allantoin; resorcinol; cantharidin; bimatoprost; becaplermin; delgocitinib; trifarotene; tirbanibulin; roflumilast; tapinarof
baricitinib; tralokinumab; abrocitinib; diflucortolone; fluocinonide; oxymetazoline; berdazimer; retapamulin; alitretinoin; bexarotene; ichthammol; tacalcitol
clascoterone; ingenol mebutate=ingenol

Cancer and immune medicines | Name a checkpoint inhibitor or another immune treatment for cancer
nivolumab=opdivo; pembrolizumab=keytruda; CAR T cell therapy=car t=car t cells; ipilimumab=yervoy; atezolizumab=tecentriq; interleukin 2=aldesleukin=il2; interferon alfa=interferon=interferon alpha; BCG=bcg vaccine; rituximab; avelumab; durvalumab=imfinzi; thalidomide; imiquimod; lenalidomide; relatlimab; blinatumomab; axicabtagene ciloleucel=axicabtagene=yescarta; tisagenlecleucel=kymriah; tremelimumab; dostarlimab; cemiplimab
talimogene laherparepvec=t vec; sipuleucel t=sipuleucel; nogapendekin alfa; teclistamab; tebentafusp; brexucabtagene autoleucel=brexucabtagene; lisocabtagene maraleucel=lisocabtagene; ciltacabtagene autoleucel=ciltacabtagene=carvykti; idecabtagene vicleucel=idecabtagene; sugemalimab; retifanlimab; camrelizumab; sintilimab; toripalimab; tislelizumab
zimberelimab; pomalidomide; afamitresgene autoleucel=afamitresgene; lifileucel; tarlatamab; elranatamab; talquetamab; mosunetuzumab; epcoritamab; glofitamab
obecabtagene autoleucel=obecabtagene; mifamurtide; adebrelimab; ivonescimab; cadonilimab; serplulimab
penpulimab; cosibelimab

Cancer and immune medicines | Name an antimetabolite, or a chemotherapy drug from a plant
methotrexate; paclitaxel=taxol; vincristine; fluorouracil=5 fluorouracil=5fu; mercaptopurine=6 mercaptopurine; docetaxel=taxotere; gemcitabine; etoposide; vinblastine; capecitabine; azathioprine; irinotecan; hydroxycarbamide=hydroxyurea; cytarabine; pemetrexed; vinorelbine; topotecan; nab paclitaxel=abraxane
fludarabine; tioguanine=thioguanine; decitabine; clofarabine; trabectedin; vindesine; teniposide; cabazitaxel; cladribine; azacitidine; tegafur=s 1=teysuno; colchicine
carmofur; eribulin; floxuridine; pentostatin; vinflunine; trifluridine=lonsurf=tipiracil; nelarabine; pralatrexate; raltitrexed
lurbinectedin; troxacitabine; podophyllotoxin; ixabepilone; aminopterin
homoharringtonine=omacetaxine; belotecan

Safety and practice | Name a drug that can damage hearing
furosemide=loop diuretic=loop diuretics; gentamicin=aminoglycoside=aminoglycosides; aspirin=salicylate=salicylates; vancomycin; cisplatin; streptomycin; amikacin; quinine; erythromycin; carboplatin; neomycin; tobramycin; bumetanide; ibuprofen=nsaids=nsaid; etacrynic acid=ethacrynic acid; naproxen; chloroquine; azithromycin
clarithromycin; vincristine; hydroxychloroquine; kanamycin; oxaliplatin; torasemide; nitrogen mustard=chlormethine; polymyxin B; interferon; methotrexate; hydrocodone; sildenafil; chlorhexidine
minocycline; mefloquine; bleomycin; quinidine; colistin; indometacin; desferrioxamine=deferoxamine; capreomycin; teprotumumab
plazomicin; deferasirox; netilmicin; paromomycin; viomycin
misonidazole; eflornithine

Safety and practice | Name a drug that can harm the kidneys
ramipril=ace inhibitor=ace inhibitors; ibuprofen=nsaid=nsaids; gentamicin=aminoglycoside=aminoglycosides; iodinated contrast=contrast=contrast media=radiocontrast; lithium; furosemide=diuretics=diuretic; methotrexate; vancomycin; naproxen; diclofenac; amphotericin B=amphotericin; omeprazole=ppi=proton pump inhibitor; aspirin; co trimoxazole; penicillin=penicillins=flucloxacillin; losartan=arb=angiotensin receptor blocker; paracetamol; cisplatin; ciclosporin=cyclosporine; trimethoprim; tacrolimus; lisinopril; amikacin; tobramycin; aciclovir; candesartan; gold; polymyxin B; zoledronic acid=bisphosphonate=bisphosphonates; spironolactone; mannitol
streptomycin; ciprofloxacin; allopurinol; rifampicin; tenofovir; enalapril; neomycin; sulfadiazine=sulfonamides; celecoxib; colistin; hydralazine; ketorolac; indinavir; penicillamine; ifosfamide; perindopril; phenacetin; cidofovir; dapagliflozin; indometacin; mesalazine; pamidronate; foscarnet
vitamin c; cocaine; heroin; pembrolizumab=checkpoint inhibitors; interferon; immunoglobulin=ivig; statins=rosuvastatin; quinine; aristolochic acid; phenytoin; bevacizumab; cephalosporins=cefalotin; gemcitabine; carboplatin; topiramate; kanamycin
bacitracin; orlistat; mitomycin; ganciclovir; pemetrexed; propylthiouracil; pentamidine; capreomycin; deferasirox; streptozocin
methoxyflurane; adefovir

Safety and practice | Name a drug that can harm the liver
alcohol; paracetamol=acetaminophen; atorvastatin=statin=statins=simvastatin; methotrexate; sodium valproate=valproate=valproic acid; co amoxiclav=augmentin=amoxicillin clavulanate; phenytoin; amiodarone; isoniazid; rifampicin=rifampin; flucloxacillin; oral contraceptives=combined pill=oestrogen; aspirin; anabolic steroids; diclofenac=nsaids; tetracycline; erythromycin=macrolides; carbamazepine; ketoconazole; fluconazole; allopurinol; chlorpromazine; azathioprine; halothane; sulfasalazine; nitrofurantoin; labetalol; terbinafine; methyldopa; pyrazinamide; iron; green tea extract; vitamin a; cocaine; MDMA=ecstasy; niacin=nicotinic acid; trimethoprim=co trimoxazole; ibuprofen; kava; tamoxifen; doxycycline; ciprofloxacin; phenobarbital; clozapine
clarithromycin; lamotrigine; itraconazole; minocycline; infliximab; duloxetine; zidovudine; efavirenz; nevirapine; cyproterone; griseofulvin; ethambutol; voriconazole; dantrolene; mercaptopurine; leflunomide; flutamide; didanosine; stavudine; propylthiouracil; carbimazole; bosentan; tolvaptan; tolcapone; gold; vinyl chloride; black cohosh; interferon beta; propofol; verapamil; pyrrolizidine alkaloids; comfrey
imatinib; mifepristone; disulfiram; sulfonamides; dapsone; ipilimumab; quinidine; captopril; pioglitazone; oxaliplatin; hydralazine; fenofibrate; penicillamine; methimazole; lapatinib; nefazodone; natalizumab; asparaginase; busulfan; pazopanib; dactinomycin; zafirlukast; ulipristal
perhexiline; tacrine; bedaquiline; zileuton; telithromycin; trabectedin; lomitapide; agomelatine; ambrisentan; acitretin; felbamate; pemoline; troglitazone; trovafloxacin
ximelagatran; benzbromarone

Safety and practice | Name a drug that can cause Stevens-Johnson syndrome
carbamazepine; lamotrigine; co trimoxazole=trimethoprim sulfamethoxazole=sulfonamide=sulfonamides=sulfamethoxazole=bactrim; penicillin=penicillins=amoxicillin; phenytoin; allopurinol; ibuprofen=nsaid=nsaids; sodium valproate; ciprofloxacin; phenobarbital; cephalosporin=cephalosporins; sulfasalazine; nevirapine; meloxicam; oxcarbazepine; piroxicam; paracetamol; doxycycline=tetracycline; vancomycin; modafinil; erythromycin=macrolides; naproxen; sertraline; diclofenac; trimethoprim; minocycline
celecoxib; levetiracetam; sulfadiazine; abacavir; ethosuximide; zonisamide; tenoxicam; quinine; methotrexate; ampicillin; furosemide; ivermectin; bupropion; rituximab; fluconazole; hydroxychloroquine; nivolumab; dapsone
pembrolizumab; levofloxacin; acetazolamide; efavirenz; lansoprazole; terbinafine; lenalidomide; strontium ranelate; phenylbutazone; ziprasidone; pantoprazole; armodafinil; sulfadoxine
tetrazepam; cenobamate; eslicarbazepine; rufinamide; apalutamide; enfortumab vedotin; thiacetazone=thioacetazone; valdecoxib
mogamulizumab; benznidazole

Safety and practice | Name a drug that can cause constipation
ferrous sulfate=iron=ferrous fumarate; morphine=opioid=opioids=opiates; codeine; calcium carbonate=calcium; amlodipine=calcium channel blocker=calcium channel blockers; methadone; fentanyl; amitriptyline=tricyclic=tricyclics=tricyclic antidepressants; oxycodone; tramadol; verapamil; loperamide; ondansetron; aluminium hydroxide=antacid=antacids; furosemide=diuretics=diuretic; diphenhydramine=antihistamine=antihistamines; olanzapine=antipsychotics; buprenorphine; oxybutynin=anticholinergic=antimuscarinic=anticholinergics=antimuscarinics; clozapine; nifedipine; diltiazem; nortriptyline; hyoscine; dihydrocodeine; cyclizine; solifenacin; tolterodine; bisoprolol=beta blockers; ibuprofen=nsaids; bismuth; atropine; gabapentin
alendronic acid; clonidine; promethazine; levodopa; haloperidol; hydromorphone; paroxetine; chlorpromazine; vincristine; cimetidine; quetiapine; pethidine; imipramine; pregabalin; hydroxyzine; clomipramine; sucralfate; colestyramine=cholestyramine; trihexyphenidyl; tapentadol; semaglutide=glp1; chlorphenamine; bendroflumethiazide; benzatropine; procyclidine
glycopyrronium; propantheline; lithium; barium=barium sulfate; calcium polystyrene sulfonate=sodium polystyrene sulfonate; thalidomide; phenytoin; carbamazepine; omeprazole; venlafaxine; isotretinoin; mirtazapine; duloxetine; aripiprazole; liraglutide; phenelzine; octreotide; bortezomib
vinblastine; hydralazine; pramipexole; granisetron; ranolazine; sevelamer; palonosetron; diphenoxylate; dicycloverine; colestipol; colesevelam
ziconotide; alosetron

Safety and practice | Name a drug whose blood level is monitored
lithium; vancomycin; digoxin; gentamicin; ciclosporin=cyclosporine; phenytoin; theophylline=aminophylline; tacrolimus; sodium valproate=valproate=valproic acid; methotrexate; phenobarbital; carbamazepine; clozapine; amikacin; sirolimus; tobramycin; caffeine; paracetamol; streptomycin; lamotrigine; itraconazole; levothyroxine; infliximab; everolimus
adalimumab; voriconazole; mycophenolate; primidone; busulfan; posaconazole; aminophylline theophylline; ethosuximide; teicoplanin; enoxaparin=low molecular weight heparin; aspirin=salicylate; lidocaine; clonazepam; amitriptyline; chloramphenicol; amiodarone; haloperidol
isoniazid; olanzapine; imatinib; hydroxychloroquine; imipramine; topiramate; colistin; nortriptyline; quinidine; efavirenz; linezolid; dabigatran
levetiracetam; procainamide; tricyclics; flecainide; cycloserine; disopyramide; perampanel
mitotane; flucytosine

Safety and practice | Name a drug that can harm an unborn baby
alcohol; sodium valproate=valproate=valproic acid=epilim; warfarin; methotrexate; thalidomide; ramipril=ace inhibitor=ace inhibitors; lithium; doxycycline=tetracycline=tetracyclines; phenytoin; carbamazepine; isotretinoin=roaccutane=retinoid=retinoids=vitamin a; tobacco=smoking=nicotine; cocaine; ibuprofen=nsaid=nsaids; losartan=arb=arbs=candesartan; atorvastatin=statin=statins; paroxetine=ssri=ssris; phenobarbital; misoprostol; trimethoprim; topiramate; diethylstilbestrol=stilboestrol; mycophenolate; carbimazole=methimazole; acitretin; cannabis; heroin=opioids; atenolol=beta blockers; testosterone; radioiodine=radioactive iodine; aspirin; diazepam=benzodiazepines; finasteride
ciprofloxacin; gentamicin=aminoglycosides=streptomycin; cyclophosphamide; ribavirin; chloramphenicol; amiodarone; fluconazole; lamotrigine; azathioprine; fluorouracil; enalapril; lisinopril; efavirenz; danazol; dutasteride; lenalidomide; penicillamine; leflunomide; propylthiouracil; bosentan; tazarotene; lead; mercury; quinine
tamoxifen; toluene; trastuzumab; imatinib; mifepristone; pregabalin; nitrofurantoin; griseofulvin; ergotamine; primidone; chlorambucil; fingolimod; dolutegravir; indometacin; busulfan; aliskiren; ambrisentan
hydroxycarbamide; tolvaptan; bexarotene; etretinate; aminopterin; vismodegib; teriflunomide; pomalidomide; riociguat; macitentan
trimethadione; miltefosine

Safety and practice | Name something that interacts with warfarin
vitamin K=leafy greens=green vegetables=kale=spinach=broccoli; alcohol; aspirin; ibuprofen=nsaid=nsaids=naproxen=diclofenac; erythromycin=macrolides; St John's wort; cranberry juice=cranberry; simvastatin=statin=statins; metronidazole; ciprofloxacin; phenytoin; amiodarone; carbamazepine; fluconazole; clarithromycin; rifampicin=rifampin; grapefruit juice=grapefruit; prednisolone=steroids=corticosteroids; co trimoxazole=sulfamethoxazole=trimethoprim; paracetamol; heparin; doxycycline=tetracycline; fluoxetine=ssri=ssris=sertraline; phenobarbital=barbiturates; tramadol; amoxicillin; azithromycin; omeprazole; clopidogrel; atorvastatin; cimetidine; levothyroxine; rosuvastatin; miconazole; enoxaparin; rivaroxaban=apixaban=doac; fish oil=omega 3; green tea
cannabis; ginger; garlic; oral contraceptives; avocado; ginseng; tamoxifen; ginkgo=ginkgo biloba; glucosamine; isoniazid; ketoconazole; allopurinol; venlafaxine; itraconazole; azathioprine; fluorouracil=capecitabine; disulfiram; sulfonamides; celecoxib; duloxetine; quinidine; levofloxacin; sulfasalazine; griseofulvin; voriconazole; fenofibrate=fibrates=bezafibrate; dipyridamole; esomeprazole; mercaptopurine
gemfibrozil; colestyramine=cholestyramine; zafirlukast; propafenone; mirabegron; vitamin c; vitamin e; tobacco smoke=smoking; testosterone; mango; dong quai; turmeric=curcumin; goji berries=goji; methylphenidate; coenzyme q10; imatinib; ritonavir; orlistat; efavirenz; ezetimibe; danazol
nevirapine; sucralfate; phenylbutazone; leflunomide; oxandrolone; vemurafenib; propylthiouracil=carbimazole; bosentan; noscapine; tigecycline; entacapone; dronedarone; aprepitant
danshen; sulfinpyrazone

Safety and practice | Name a drug that can cause serotonin syndrome
MDMA=ecstasy; fluoxetine=ssri=ssris; tramadol; sertraline; St John's wort; amitriptyline=tricyclic=tricyclics; citalopram; paroxetine; venlafaxine=snri; phenelzine=maoi=maois; sumatriptan=triptan=triptans; duloxetine; escitalopram; cocaine; methylene blue=methylthioninium chloride; lithium; LSD; amphetamine=amphetamines; fentanyl; trazodone; dextromethorphan; imipramine; pethidine=meperidine; mirtazapine; clomipramine; ondansetron; selegiline; linezolid; fluvoxamine; tranylcypromine; moclobemide
methadone; methamphetamine; sodium valproate; oxycodone; tryptophan; methylphenidate; buprenorphine; bupropion; levodopa; carbamazepine; olanzapine; metoclopramide; buspirone; nortriptyline; ergotamine; nefazodone; granisetron; rasagiline; rizatriptan; lisdexamfetamine; zolmitriptan; isocarboxazid
tapentadol; desvenlafaxine; vortioxetine; oxitriptan=5 htp; syrian rue; nutmeg; ginseng; psilocybin; ayahuasca; phentermine; risperidone; ritonavir; mephedrone; sibutramine; fenfluramine; chlorphenamine=chlorpheniramine
cyclobenzaprine; pentazocine; lorcaserin; dihydroergotamine; lasmiditan; dextropropoxyphene; vilazodone; milnacipran; tedizolid; procarbazine
safinamide; metaxalone

Safety and practice | Name a side effect of long-term oral steroids
moon face=round face; weight gain=obesity=central obesity; diabetes=hyperglycaemia=high blood sugar=type 2 diabetes=steroid induced diabetes; infection=immunosuppression=increased infection risk; osteoporosis; hypertension=high blood pressure; mood changes=depression=mood disturbance; thin skin=skin thinning=skin atrophy; increased appetite; insomnia=sleep disturbance; bruising=easy bruising; adrenal suppression=adrenal insufficiency=addisonian crisis=adrenal crisis; peptic ulcer=gastric ulcer=stomach ulcer; Cushing's=cushingoid=cushings syndrome; cataracts=cataract; hirsutism=hair growth; striae=stretch marks; growth suppression=stunted growth=growth retardation; proximal myopathy=myopathy=muscle weakness=muscle wasting
poor wound healing=delayed healing; fluid retention=oedema=sodium retention; buffalo hump=dorsocervical fat pad; acne; glaucoma=raised intraocular pressure; psychosis=steroid psychosis=mania; gastritis=dyspepsia=indigestion; heart failure; fracture=fractures=vertebral fracture; oral candidiasis=thrush=oral thrush; irritability=agitation; menstrual irregularity=amenorrhoea; pancreatitis
avascular necrosis=osteonecrosis; dyslipidaemia=hyperlipidaemia; hypokalaemia; neutrophilia=leucocytosis; fatty liver; headache; hypogonadism=reduced libido; sweating; reactivation of tuberculosis=tuberculosis=tb reactivation; tendon rupture
shingles; hiccups; benign intracranial hypertension=idiopathic intracranial hypertension; metabolic alkalosis; telangiectasia; strongyloides hyperinfection=strongyloides
epidural lipomatosis; central serous chorioretinopathy=central serous retinopathy

Safety and practice | Name an antimuscarinic side effect
dry mouth=xerostomia; blurred vision; constipation; tachycardia=fast heart rate; confusion=delirium; urinary retention; dry eyes; mydriasis=dilated pupils; flushing; hallucinations; dizziness; drowsiness=sedation
memory loss=cognitive impairment=dementia; dry skin=reduced sweating=anhidrosis=anhydrosis; falls; hyperthermia=fever; angle closure glaucoma=glaucoma=acute glaucoma=raised intraocular pressure; agitation; palpitations; photophobia
coma; seizures; nausea; dental caries; heartburn=reflux; arrhythmia
ataxia; dysphagia; paralytic ileus=ileus
loss of accommodation=cycloplegia; bronchodilation=reduced bronchial secretions

Safety and practice | Name a dosage form
cream; tablet; injection; capsule; inhaler; solution; drops=eye drops=ear drops; liquid; powder; suspension; patch=transdermal patch; spray=nasal spray; gel; syrup; ointment; suppository; film; modified release tablet=slow release=extended release=controlled release; suspension for injection; pill; paste; foam; effervescent tablet=soluble tablet=dispersible tablet; shampoo; implant; lotion; enteric coated tablet=gastro resistant tablet; infusion; elixir; sublingual tablet; wafer; chewable tablet; nebule=nebuliser solution; emulsion; enema
granules; mouthwash; lozenge; sachet; pessary; caplet; paint; prefilled syringe=pen; vaginal ring; depot injection=depot; intrauterine device=intrauterine system; chewing gum=gum; dusting powder; dry powder inhaler; plaster; buccal tablet; lollipop; medicated bandage; aerosol; metered dose inhaler; tincture; gargle; orodispersible tablet; liniment; collodion; pastille
softgel; linctuses; linctus; spirit; stick; mixture; infusion bag; extract; bath additive; jelly; irrigation; cartridge; nail lacquer=lacquer; ocular insert; vial; pellet; draught; varnish
microneedle patch; balsam; intravitreal implant; cachet; poultice; ampoule; mucilage; globule; insufflation; troche; lyophilisate
oxymel; pulvule

Safety and practice | Name a route of administration
oral=by mouth=po=enteral; intramuscular=im; intravenous=iv; subcutaneous=sc=subcut; rectal=pr; inhaled=inhalation=pulmonary; intranasal=nasal; topical=cutaneous; sublingual; ocular=ophthalmic=eye drops; otic=ear drops=aural=auricular; nasogastric=ng=nasogastric tube; vaginal=pv; epidural; buccal; transdermal; intrathecal; intradermal; gastrostomy=peg; intra arterial=intraarterial; intra articular=intraarticular; endotracheal=intratracheal; intraperitoneal
intracardiac; intravitreal; nebulised=nebulized; intravesical; intraosseous; jejunostomy; nasojejunal; intrapleural; dental; umbilical; intra amniotic; caudal; periodontal; urethral=intraurethral; intrauterine; gingival
subdermal; insufflation; intracerebroventricular=intraventricular; iontophoresis; intratumoral=intratumoural; subconjunctival; intralesional; retrobulbar; intracoronary; subgingival; perineural; intracavernosal=intracavernous
peribulbar; oromucosal; intracisternal; intratympanic; intrabursal; intradiscal; intralymphatic
intracameral; hypodermoclysis

Safety and practice | Name an excipient (an inactive ingredient in a medicine)
water=purified water; starch=maize starch=corn starch=potato starch; lactose; gelatin=gelatine; sucrose=sugar; alcohol=ethanol; titanium dioxide; microcrystalline cellulose=cellulose; magnesium stearate; glycerol=glycerin; talc; mannitol; dye=colouring=colour; iron oxide; silicon dioxide=silica=colloidal silica; soft paraffin=white soft paraffin=petrolatum; polysorbate 80=polysorbate=tween 80=tween; sodium chloride; polyethylene glycol=macrogol=peg; preservative=benzyl alcohol; stearic acid; flavouring=peppermint; povidone=pvp=polyvinylpyrrolidone; xanthan gum; propylene glycol; aspartame; sorbitol; croscarmellose sodium=croscarmellose; hypromellose=hpmc=hydroxypropyl methylcellulose; arachis oil=peanut oil; lanolin=wool fat; acacia=gum arabic; carnauba wax=beeswax=wax; glucose=dextrose; calcium phosphate=dibasic calcium phosphate=dicalcium phosphate; citric acid; liquid paraffin
sodium benzoate; sodium metabisulfite=sulfites=metabisulfite; shellac; sodium lauryl sulfate; benzalkonium chloride; sodium starch glycolate; lecithin; methylparaben=parabens=paraben=methyl hydroxybenzoate=propylparaben; triethyl citrate; saccharin; xylitol; methacrylic acid copolymer=eudragit; carmellose sodium=carboxymethylcellulose=carmellose; maltodextrin; pregelatinised starch; tartrazine; tragacanth; ethylcellulose; crospovidone; sunset yellow; sesame oil; castor oil=polyoxyl castor oil=cremophor; soya oil=soybean oil; polyvinyl alcohol; hydrochloric acid; calcium carbonate; ascorbic acid
sodium hydroxide; sodium citrate; quinoline yellow; indigo carmine; cetostearyl alcohol=cetyl alcohol; sodium alginate; carmine=cochineal; hydrofluoroalkane=hfa=norflurane=propellant; phenol; albumin; butylated hydroxyanisole=bha; pectin; bentonite; kaolin; edetate=disodium edetate=edta; hydroxypropyl cellulose; sucralose; butylated hydroxytoluene=bht; vanillin
thiomersal=thimerosal; trehalose; cyclodextrin; sodium stearyl fumarate; maltitol; erythrosine; triacetin; metacresol; chlorobutanol; carbomer; poloxamer; isomalt
colophony; copovidone

Safety and practice | Name a term used in pharmacokinetics
half-life=half life=elimination half life; distribution; excretion=elimination; metabolism; absorption; first pass metabolism=first pass=first pass effect; steady state; volume of distribution=vd; clearance=renal clearance; bioavailability; first order kinetics=first order; time to peak=tmax; zero order kinetics=zero order; area under the curve=auc; peak concentration=cmax=peak; therapeutic window=therapeutic index=therapeutic range; trough=cmin=trough level; maintenance dose; protein binding=plasma protein binding; loading dose; prodrug; phase 1=phase i=phase 1 metabolism; phase 2=phase ii=phase 2 metabolism; elimination rate constant=rate constant; active transport; free fraction=unbound fraction; michaelis menten=non linear=saturable; plasma concentration=drug concentration
blood brain barrier; reduction; compartment=two compartment model=one compartment model=compartment model; extraction ratio; ionisation=ion trapping; enzyme induction=induction; diffusion=passive diffusion; enzyme inhibition=inhibition; accumulation; oxidation; dosing interval; tubular secretion; lipid solubility=lipophilicity; hydrolysis; glomerular filtration; glucuronidation=conjugation; tubular reabsorption=reabsorption; enterohepatic circulation=enterohepatic recirculation; bioequivalence; mean residence time
terminal half life; context sensitive half time; minimum effective concentration; minimum toxic concentration; tissue binding; therapeutic drug monitoring; liberation; p glycoprotein=efflux=efflux pump; population pharmacokinetics; intrinsic clearance; dissolution; absolute bioavailability; partition coefficient; hepatic clearance
redistribution; methylation; perfusion; pka; acetylation=acetylator=acetylator status; hysteresis; vmax; sulfation; autoinduction
allometric scaling; flip flop kinetics

Safety and practice | Name a term used in pharmacodynamics, or a type of drug target
ion channel; enzyme; receptor; antagonist; agonist; non competitive antagonist=non competitive inhibition=non competitive; G protein coupled receptor=gpcr=g protein; competitive antagonist=competitive inhibition=competitive; transporter=carrier; tolerance; efficacy; affinity; partial agonist; potency; inverse agonist; upregulation=up regulation; side effect=adverse effect; downregulation=down regulation; second messenger; dose response curve=dose response; therapeutic index=therapeutic window; nuclear receptor; full agonist; voltage gated ion channel; irreversible antagonist=irreversible; tyrosine kinase receptor=receptor tyrosine kinase=tyrosine kinase=kinase; selectivity=specificity
synergism=synergy; ligand gated ion channel; ligand; allosteric modulator=positive allosteric modulator=allosteric; desensitisation=tachyphylaxis; EC50=ed50; binding site=active site; off target effect; cyclic amp=camp; dna; hill coefficient=hill equation; pump=proton pump=sodium potassium pump; spare receptors=receptor reserve; additive effect=additive; intrinsic activity; dependence; signal transduction=signalling; allosteric site=orthosteric site; antagonism; ribosome
potentiation; Emax; LD50=td50; IC50; residence time; ceiling effect; structural protein; rebound=rebound effect; inhibition constant=ki; super agonist; chemical antagonist; silent antagonist; physiological antagonist=functional antagonist; dissociation constant=kd
receptor occupancy; beta arrestin; cytokine; hysteresis; uncompetitive; tubulin; proteasome; tolerability
schild plot=pa2; biased agonism=functional selectivity

Safety and practice | Name a Latin abbreviation or shorthand used on prescriptions
PRN=as required=as needed; QDS=qid=four times a day=four times daily; OD=qd=once daily=once a day; TDS=tid=three times a day=three times daily; BD=bid=twice daily=twice a day; nocte=on=at night=hs; PO=oral=by mouth; mane=om=in the morning; stat=immediately; IM=intramuscular; IV=intravenous; PC=after food=after meals; AC=before food=before meals; TOP=topical; PR=rectal; SC=subcut=subcutaneous; NG=nasogastric; SL=sublingual; PV=vaginal; Rx; INH=inhaled; NEB=nebulised; cc=with food; MR=xl=sr=er=modified release; sos=if necessary; mdu=as directed=ud
q4h=every 4 hours; q6h=every 6 hours; q8h=every 8 hours; q12h=every 12 hours; ad lib=as much as desired; OP=original pack; ID=intradermal; cap; mitte=quantity to supply=dispense; sig=label; gtt=drops; aa; tab; EC=enteric coated; mcg=microgram; buccal; NKDA; ex aq=in water; ss=half
alt die=alternate days=qod=alternate; crem=cream; rep=repeat; narist=nose drops; auristillae=ear drops=aurist; pulv=powder; qs=sufficient quantity; mist=mixture; oculentum=oc=eye ointment; lin=liniment; ung=ointment; ut dict; supp
tinct=tincture; omni nocte; dtd; elix; nebul; troch; pess; guttae
collut=mouthwash; qqh

Safety and practice | Name a medicine you can buy at a pharmacy without a prescription
aspirin; ibuprofen=nurofen=advil; paracetamol=acetaminophen=panadol=tylenol; cetirizine=zyrtec; levonorgestrel=morning after pill=emergency contraception=plan b=levonelle; hydrocortisone=hydrocortisone cream; senna; gaviscon=antacid=antacids=rennie; pseudoephedrine=sudafed; loratadine=claritin; loperamide=imodium; clotrimazole=canesten; chlorphenamine=piriton=chlorpheniramine; iron=ferrous sulfate; vitamin D; aciclovir=zovirax=cold sore cream; nicotine replacement=nicotine=nicotine gum=nicotine patch; folic acid; codeine=co codamol; diclofenac gel=diclofenac=voltarol=voltaren; dioralyte=oral rehydration salts; benzoyl peroxide; fexofenadine=telfast=allegra; lidocaine; emollient=moisturiser; naproxen; diphenhydramine=nytol; omeprazole; fluconazole; dextromethorphan; mebendazole; lactulose; famotidine; bisacodyl; macrogol; multivitamin=multivitamins=vitamin c; peppermint oil; sildenafil=viagra connect; zinc oxide=sudocrem; salicylic acid; magnesium; melatonin; orlistat=alli; menthol=vicks; glucosamine
povidone iodine=betadine; minoxidil=regaine=rogaine; bismuth subsalicylate=pepto bismol; chloramphenicol; promethazine=phenergan; esomeprazole=nexium; calamine; ketoconazole=nizoral; sodium cromoglicate=opticrom; permethrin; ispaghula husk=fybogel=psyllium=metamucil; phenylephrine; fluticasone=flonase=flixonase; guaifenesin; terbinafine=lamisil; miconazole=daktarin; hyoscine=buscopan=kwells; mometasone; pantoprazole; simeticone=simethicone; ulipristal=ellaone; beclometasone=beconase; cinnarizine=stugeron; oxymetazoline; xylometazoline=otrivine; docusate; dimeticone; hypromellose=artificial tears; crystal violet; coal tar; estradiol=gina; st johns wort; potassium citrate
tranexamic acid=cyklo f; glycerol=glycerin; naloxone; capsaicin; choline salicylate=bonjela; alginate; azithromycin; sodium picosulfate; ranitidine; triamcinolone=nasacort; malathion; benzocaine; sumatriptan; tadalafil; budesonide; nystatin; adapalene; meclozine=meclizine; prochlorperazine=buccastem; doxylamine; dihydrocodeine=paramol; flurbiprofen=strefen; pyrantel; desloratadine
azelastine; cyclizine; triprolidine; nizatidine; dithranol; clobetasone; tioconazole; pholcodine; ketotifen; amorolfine; carbocisteine; bromhexine; benzydamine=difflam; levocetirizine; desogestrel
crotamiton=eurax; acrivastine

Safety and practice | Name a drug that can turn urine a different colour
rifampicin=rifampin; senna; levodopa=co careldopa=sinemet; nitrofurantoin; methylene blue=methylthioninium chloride; warfarin; propofol; doxorubicin; metronidazole; amitriptyline; phenazopyridine; iron=ferrous sulfate; riboflavin=vitamin b2=b vitamins=multivitamin; laxatives; dantron=co danthramer; phenytoin; chloroquine; cascara; phenolphthalein; sulfasalazine; methyldopa; triamterene; daunorubicin; rifabutin; indometacin
desferrioxamine=deferoxamine; hydroxocobalamin; entacapone; vitamin c; vitamin a; indigo carmine; ibuprofen; heparin; quinine; sorbitol; fluorescein; promethazine; isoniazid; phenothiazines=chlorpromazine; cimetidine; metoclopramide; imipenem
linezolid; primaquine; sunitinib; mitoxantrone; tinidazole; flutamide; methocarbamol; mepacrine=quinacrine; clofazimine; zaleplon; propylthiouracil; epirubicin
phenindione; deferiprone; cefdinir; eltrombopag; idarubicin; nitazoxanide; rifapentine
epacadostat; tolcapone

Safety and practice | Name a drug that can cause agranulocytosis or low white cells
methotrexate; clozapine; carbimazole; chemotherapy=cyclophosphamide=cytotoxics; carbamazepine; azathioprine; methimazole=thiamazole; propylthiouracil; co trimoxazole=trimethoprim sulfamethoxazole=sulfamethoxazole=sulfonamides; phenytoin; chloramphenicol; trimethoprim; mirtazapine; zidovudine; linezolid; sulfasalazine; mycophenolate; mercaptopurine; ganciclovir; leflunomide; deferiprone; hydroxycarbamide; valganciclovir; gold; penicillin=penicillins=benzylpenicillin; ibuprofen=nsaids=nsaid; interferon=interferon alfa; sodium valproate; vancomycin; cisplatin; colchicine; paclitaxel; doxorubicin; rituximab
olanzapine; cephalosporins=ceftriaxone; chlorpromazine; docetaxel; fluorouracil; carboplatin; quetiapine; infliximab; dapsone; captopril; levamisole; procainamide; phenylbutazone; penicillamine; indometacin; tocilizumab; flucytosine; mianserin; metamizole=dipyrone; ticlopidine; cocaine; quinine; propranolol; spironolactone; furosemide=thiazides
amitriptyline; chloroquine; omeprazole; isoniazid; allopurinol; imatinib; tacrolimus; hydroxychloroquine; cimetidine; ranitidine; imipramine; clomipramine; quinidine; pyrimethamine; nitrofurantoin; terbinafine; lenalidomide; alemtuzumab
palbociclib; meprobamate; mesalazine; anakinra; valaciclovir; amodiaquine; ethosuximide; ruxolitinib; bedaquiline; chlorpropamide; tolbutamide
aprindine; tocainide

Safety and practice | Name a drug that makes skin burn more easily in the sun
doxycycline=tetracycline=tetracyclines; amiodarone; methotrexate; ciprofloxacin=fluoroquinolone=quinolones; isotretinoin=retinoids=retinoid; bendroflumethiazide=thiazide=thiazides=hydrochlorothiazide; St John's wort; co trimoxazole=sulfonamides=sulfamethoxazole; naproxen=nsaid=nsaids; furosemide; tretinoin; chlorpromazine=phenothiazines; azathioprine; hydroxychloroquine; griseofulvin; voriconazole; ketoprofen; lymecycline; coal tar; enalapril=ace inhibitors; amlodipine=calcium channel blockers; ibuprofen; nalidixic acid; benzoyl peroxide; simvastatin=statins; quinine; amitriptyline=tricyclics; carbamazepine; promethazine; isoniazid; diclofenac
fluorouracil; minocycline; diltiazem; glibenclamide=sulfonylurea=sulfonylureas; dapsone; levofloxacin; adapalene; methoxsalen=psoralen=psoralens; vemurafenib; piroxicam; vandetanib; pirfenidone; acitretin; demeclocycline; oral contraceptives=ethinylestradiol; aminolevulinic acid; bergamot=bergapten; paclitaxel; chloroquine; diphenhydramine; omeprazole; clopidogrel; olanzapine
trimethoprim; itraconazole; imatinib; nifedipine; celecoxib; losartan=candesartan; quinidine; temozolomide; sulfasalazine; vinblastine; terbinafine; hydralazine; capecitabine; sitagliptin; thioridazine; oxybenzone; dacarbazine
leflunomide; flutamide; triamterene; ruxolitinib; dronedarone; tazarotene; chlortalidone; tolbutamide; sparfloxacin; lomefloxacin
porfimer; verteporfin

Safety and practice | Name a vaccine or a type of vaccine
live attenuated=live; COVID-19=covid vaccine=pfizer=comirnaty=moderna; influenza=flu vaccine=flu; mRNA; HPV=gardasil; MMR=measles mumps rubella; meningococcal=men b=bexsero=men c=menacwy; inactivated=killed; hepatitis B=engerix; polio=ipv=inactivated polio vaccine; subunit=recombinant; tetanus; BCG; rotavirus=rotarix; pneumococcal=prevenar=pneumovax; toxoid; 6 in 1=hexavalent=infanrix hexa; viral vector=vector=adenovirus vector=astrazeneca; whooping cough=pertussis; hepatitis A=havrix; shingles=shingrix=zoster=zostavax
conjugate; diphtheria; diphtheria tetanus pertussis=dtp=dtap=tdap=boostrix; RSV=abrysvo=arexvy; varicella=chickenpox; Hib=haemophilus influenzae b; DNA; yellow fever; virus-like particle=vlp; Japanese encephalitis; protein subunit; oral polio vaccine=opv=sabin; cholera=dukoral; mpox=smallpox=vaccinia; rabies
tick borne encephalitis; typhoid; polysaccharide; MMRV; whole cell; split virion=split; Q fever; plague; dendritic cell=sipuleucel t; malaria=mosquirix=r21
Ebola=ervebo; peptide; anthrax; dengue=qdenga=dengvaxia; chikungunya; acellular
outer membrane vesicle=omv; self amplifying rna=self amplifying mrna
`;
if (typeof module !== 'undefined') module.exports = BANK;
