// Explicit author correspondences selected against already public source excerpts.
// These are source references, never validated dictionary senses or evidence.
const entries=[
 ['lb1-abandon','ban','甭','ban与甭同音'],
 ['lb1-deal','deal','递','deal递'],
 ['lb1-democrat','democrat','半治','demcrat，半治'],
 ['lb1-early','early','耳先听','early，耳先听'],
 ['lb1-food','food','福','有食物为福'],
 ['lb1-food','food','口头福','food口头福'],
 ['lb1-health','health','和','health，和'],
 ['lb1-key','key','启子','key启子'],
 ['lb1-lead','lead','立者','lead立者'],
 ['lb1-left','left','来','left来lai'],
 ['lb1-line','line','拦','line拦'],
 ['lb1-place','place','帕旮旯','place帕旮旯'],
 ['lb1-regress','regress','归','regress，归'],
 ['lb1-room','room','容','room容'],
 ['lb1-season','season','海的儿子','season，海的儿子'],
 ['lb1-ship','ship','艄公','ship艄公'],
 ['lb1-suggest','suggest','下给','suggest，下给'],
 ['lb1-team','team','屉','team，屉'],
 ['lb1-type','typeA','胎','typeA胎'],
 ['lb2-aboutissement','boutis','被子','boutis被子'],
 ['lb2-home','home','巢穴','home巢穴'],
 ['lb4-gen','general','广','general广/整'],
 ['lb4-gen','general','整','general广/整'],
 ['lb3-author-008','cure','帰','cure帰'],
 ['lb3-author-066','potentiel','潜','potentiel，潜'],
 ['lb3-author-069','spectaculair','壮光','spectaculair可以对应壮光'],
 ['lb3-author-070','vol','卷','vol卷'],
 ['lb3-author-081','feuille','火行','feuille叶子，叶子是火行'],
 ['lb3-author-143','l','线','加l就是线'],
 ['lb3-author-143','s','信','加s就是信'],
];
const props=[
 ['lb3-author-077','father','乾','父代表权利，那么father，power，或者代表天，乾卦代表天，父，刚强，权利'],
 ['lb3-author-081','feuille','', 'feuille叶子，叶子是火行'],
 ['lb3-author-065','water','', 'water，世界开始为水，哗哗'],
];
export function attachSourceReferences(records){
 const index=new Map(records.map(r=>[r.id,r]));
 for(const [id,left,right,quote] of entries){
  const row=index.get(id);
  if(!row||!row.left.includes(left)||!row.right.includes(right)||!row.source.includes(quote))throw Error('Author reference does not match source '+id+' '+left+' '+right);
  (row.authorPairs??=[]).push({left,right,quote,origin:row.sourceKind==='original-excerpt'?'author-source-reference':'editorial-source-reference',status:'unreviewed'});
 }
 for(const [id,member,tag,quote] of props){
  const row=index.get(id);
  if(!row||!row.left.includes(member)||!row.source.includes(quote))throw Error('Property reference does not match source '+id);
  (row.propertyReferences??=[]).push({member,tag,quote,origin:'author-cultural-reference',status:'unreviewed'});
 }
 return records;
}
