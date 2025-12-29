const form = document.getElementById('empleadoForm');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  
  try {
    const submitBtn = form.querySelector('.btn-submit');
    const originalText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Registrando...';
    
    const data = new FormData(form);
    const res = await fetch('/api/empleados', {
      method: 'POST',
      body: data
    });
    
    const result = await res.json();
    
    if (res.ok) {
      alert('✅ ' + (result.msg || 'Empleado registrado exitosamente'));
      form.reset();
    } else {
      alert('❌ Error: ' + (result.error || 'No se pudo registrar el empleado'));
    }
  } catch (error) {
    console.error('Error:', error);
    alert('❌ Error de conexión: ' + error.message);
  } finally {
    const submitBtn = form.querySelector('.btn-submit');
    submitBtn.disabled = false;
    submitBtn.textContent = 'Registrar';
  }
});
