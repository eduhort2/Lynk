(()=>{

const modules=[
['IA no WhatsApp','Assistente de IA para WhatsApp','O assistente identifica o motivo do contato, reúne os dados iniciais e encaminha o pedido para quem vai atender. Experimente três tipos de conversa.'],
['Estoque','Controle de estoque','Registre entradas e saídas por produto. O saldo muda a cada movimentação e o sistema indica quando é hora de repor.'],
['Financeiro','Contas a pagar e a receber','Acompanhe o caixa e os valores pendentes. Confirmar um recebimento ou pagar uma conta altera o saldo e atualiza a previsão.'],
['Logística','Pedidos e entregas','Acompanhe cada pedido da separação à entrega. Ao concluir uma etapa, o próximo responsável sabe o que precisa fazer.'],
['Agenda','Agenda de atendimentos','Consulte os horários de um profissional, reserve um atendimento e libere o horário quando houver cancelamento.']];
const get=s=>document.getElementById('systems-demo').querySelector(s), nav=get('nav'),choices=get('#choices'),actions=get('#actions'),out=get('output');
const initial=()=>({chat:'',stock:12,last:'',received:false,paid:false,step:0,booked:[],time:'09h00'});
let state=initial(),active=0;
function button(parent,label,fn,disabled=false){const b=document.createElement('button');b.type='button';b.textContent=label;b.disabled=disabled;b.onclick=fn;parent.append(b);return b;}
const money=n=>n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
function draw(){const s=state,m=modules[active];get('h3').textContent=m[1];get('#desc').textContent=m[2];get('#cta').href='https://wa.me/5541996989493?text='+encodeURIComponent('Olá! Vi a demonstração de '+m[1]+' e gostaria de conversar sobre um projeto para minha empresa.');choices.replaceChildren();actions.replaceChildren();
[...nav.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===active)));
const act=(label,fn,disabled)=>button(actions,label,()=>{fn();draw()},disabled).classList.add('act');
if(active===0){const conv={'Produto':['Tem esse modelo em outra cor?','Qual modelo você viu e qual cor procura?'],'Orçamento':['Quanto custa esse serviço?','Me conte o que você precisa e para quando. Assim a equipe prepara a proposta.'],'Agendamento':['Vocês têm horário na sexta?','Para qual serviço? Você prefere de manhã ou à tarde?']};Object.keys(conv).forEach(k=>button(choices,k,()=>{s.chat=k;draw()}).setAttribute('aria-pressed',String(s.chat===k)));out.textContent=s.chat?'Cliente: '+conv[s.chat][0]+'\nAssistente: '+conv[s.chat][1]:'Escolha o motivo do contato para iniciar a conversa.';out.style.whiteSpace='pre-line';}
if(active===1){out.textContent='Produto A · '+s.stock+' unidades disponíveis. '+(s.stock<=5?'Reposição indicada. ':'Acima do mínimo de 5 unidades. ')+s.last;act('Registrar saída de 4',()=>{s.stock-=4;s.last='Saída registrada.'},s.stock<4);act('Receber 10 unidades',()=>{s.stock+=10;s.last='Entrada registrada.'});}
if(active===2){const cash=1000+(s.received?450:0)-(s.paid?180:0);out.textContent='Caixa: '+money(cash)+' · A receber: '+money(s.received?0:450)+' · A pagar: '+money(s.paid?0:180)+' · Saldo previsto: '+money(1270);act(s.received?'Cliente pagou':'Receber R$ 450',()=>s.received=true,s.received);act(s.paid?'Fornecedor pago':'Pagar R$ 180',()=>s.paid=true,s.paid);}
if(active===3){const steps=['Em separação','Pronto para envio','Em transporte','Entregue'];out.textContent='Pedido #1042 · '+steps[s.step]+'. '+['O estoque separa os itens.','A expedição confere o pacote e registra a saída.','A equipe acompanha o pedido até a entrega.','O atendimento já pode consultar a conclusão.'][s.step];act(['Concluir separação','Registrar envio','Confirmar entrega','Entrega concluída'][s.step],()=>s.step++,s.step===3);}
if(active===4){['09h00','10h00','14h00'].forEach(t=>button(choices,t,()=>{s.time=t;draw()}).setAttribute('aria-pressed',String(t===s.time)));const reserved=s.booked.includes(s.time);out.textContent='Agenda de sexta · '+s.time+' · '+(reserved?'Reservado para atendimento.':'Horário disponível.')+' '+(3-s.booked.length)+' de 3 horários livres.';act('Reservar horário',()=>s.booked.push(s.time),reserved);act('Cancelar reserva',()=>{s.booked=s.booked.filter(t=>t!==s.time)},!reserved);}
button(actions,'Reiniciar exemplo',()=>{const fresh=initial();const fields=[['chat'],['stock','last'],['received','paid'],['step'],['booked','time']][active];fields.forEach(k=>s[k]=fresh[k]);draw()});}
modules.forEach((m,i)=>button(nav,m[0],()=>{active=i;draw()}));draw();

})();
