// 启言英语 - 预约页交互脚本
(function(){
  const $ = (s, p=document) => p.querySelector(s);
  const $$ = (s, p=document) => Array.from(p.querySelectorAll(s));

  // ===== Toast =====
  const toastEl = $('#toast');
  let toastT;
  function toast(msg){
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastT);
    toastT = setTimeout(()=>toastEl.classList.remove('show'), 2400);
  }

  // ===== 套餐报名弹窗 =====
  const modal = $('#modal');
  const mPlan = $('#mPlan'), mPrice = $('#mPrice'), mBtnPrice = $('#mBtnPrice');

  function openModal(plan, price){
    mPlan.textContent = plan;
    const formatted = '¥' + Number(price).toLocaleString('zh-CN');
    mPrice.textContent = formatted;
    mBtnPrice.textContent = formatted;
    modal.setAttribute('aria-hidden','false');
    document.body.style.overflow = 'hidden';
  }
  function closeModal(){
    modal.setAttribute('aria-hidden','true');
    document.body.style.overflow = '';
  }
  $$('[data-plan]').forEach(btn=>{
    btn.addEventListener('click', ()=> openModal(btn.dataset.plan, btn.dataset.price));
  });
  $$('[data-close]').forEach(el=> el.addEventListener('click', closeModal));
  document.addEventListener('keydown', e=>{ if(e.key==='Escape') closeModal(); });

  // ===== 表单提交（模拟）=====
  function valid(form){
    let ok = true;
    $$('input[required], select[required]', form).forEach(el=>{
      el.style.borderColor = '';
      if(!el.value || (el.pattern && !new RegExp(el.pattern).test(el.value))){
        el.style.borderColor = '#ef4444';
        ok = false;
      }
    });
    return ok;
  }

  $('#bookForm').addEventListener('submit', e=>{
    e.preventDefault();
    if(!valid(e.target)){ toast('请填写完整的必填信息'); return; }
    const data = Object.fromEntries(new FormData(e.target).entries());
    console.log('[试听预约]', data);
    toast('预约成功！顾问将在 1 小时内联系你 🎉');
    e.target.reset();
  });

  $('#payForm').addEventListener('submit', e=>{
    e.preventDefault();
    if(!valid(e.target)){ toast('请填写完整信息'); return; }
    const data = Object.fromEntries(new FormData(e.target).entries());
    console.log('[套餐支付]', data);
    closeModal();
    toast('订单已创建，正在跳转支付...');
    setTimeout(()=> toast('✅ 支付成功！课程顾问将联系你开通账号'), 1400);
    e.target.reset();
  });

  // 平滑滚动到锚点时关闭移动端焦点
  $$('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', ()=> a.blur());
  });
})();