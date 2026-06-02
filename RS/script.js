
const evaluatorForm = document.getElementById("evaluator-form");
const jobDescInput = document.getElementById("job-desc");
const resumeInput = document.getElementById("resume-file");
const resultsContainer = document.getElementById("results-container");

// 2. مراقبة الفورم وانتظار المستخدم لكي يضغط على زر Submit
evaluatorForm.addEventListener("submit", function (event) {
  
  // تمنع هذه الدالة الصفحة من إعادة التحميل الافتراضية
  event.preventDefault(); 

  // 3. قراءة القيم التي كتبها أو رفعها المةستخدم حالياً
  const jobDescriptionText = jobDescInput.value.trim(); // trim تزيل الفراغات الزائدة
  const fileSelected = resumeInput.files[0]; // جلب الملف الأول المرفوع

  // 4. الشروط الذكية للتحقق من المدخلات (Validation)
  
  // إذا كان مربع وصف الوظيفة فارغاً
  if (jobDescriptionText === "") {
    resultsContainer.innerHTML = `<p style="color: #ef4444; font-weight: bold;">⚠️ Please enter a job description.</p>`;
    return; // إيقاف الكود هنا وعدم الاستمرار
  }

  // إذا لم يقم المستخدم برفع أي ملف
  if (!fileSelected) {
    resultsContainer.innerHTML = `<p style="color: #ef4444; font-weight: bold;">⚠️ Please upload a PDF resume.</p>`;
    return; // إيقاف الكود هنا
  }

  // 5. إذا كانت كل المدخلات سليمة، اظهر رسالة النجاح والمحاكاة
  const fileName = fileSelected.name; // الحصول على اسم الملف المرفوع
  
  resultsContainer.innerHTML = `
    <div style="color: #1e293b;">
      <h3 style="color: #4f46e5; margin-bottom: 10px;">⏳ Evaluating Resume...</h3>
      <p>Analyzing <strong>${fileName}</strong> against the provided job description.</p>
      <p style="margin-top: 15px; font-size: 0.9rem; color: #64748b;">
        *(ChatGPT integration coming in Stage 5)*
      </p>
    </div>
  `;
});