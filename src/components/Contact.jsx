import React, { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const submissions = JSON.parse(localStorage.getItem("contactSubmissions") || "[]");
    const entry = { ...form, createdAt: new Date().toISOString() };
    submissions.push(entry);
    localStorage.setItem("contactSubmissions", JSON.stringify(submissions));
    console.log("Contact form submitted:", entry);
    setStatus("Gracias — tu mensaje ha sido guardado en localStorage (demo).");
    setForm({ firstName: "", lastName: "", email: "", subject: "", message: "" });
    setTimeout(() => setStatus(null), 5000);
  };
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">CONTACTO</h2>
          <p className="text-xl text-gray-600">¿Tienes alguna pregunta? Nos encantaría escucharte</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-8">
            <h3 className="text-2xl font-semibold mb-6">INFORMACIÓN DE CONTACTO</h3>
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-gray-900 flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
              </div>
              <div>
                <h4 className="font-semibold text-lg">DIRECCIÓN</h4>
                <p className="text-gray-600">Calle Urban Style 123<br />28001 Madrid, España</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-gray-900 flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
              </div>
              <div>
                <h4 className="font-semibold text-lg">TELÉFONO</h4>
                <p className="text-gray-600">+34 91 123 45 67</p>
              </div>              
            </div>
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-gray-900 flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                </svg>
              </div>
              <div>
                <h4 className="font-semibold text-lg">EMAIL</h4>
                <p className="text-gray-600">info@urbanthreads.com</p>
              </div>              
            </div>
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-gray-900 flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              </div>
              <div>
                <h4 className="font-semibold text-lg">HORARIO</h4>
                <p className="text-gray-600">
                  Lun - Vie: 9:00 - 18:00
                  <br />
                  Sáb: 10:00 - 14:00
                </p>
              </div>              
            </div>
          </div>

          <div className="bg-white p-8 shadow-lg">
            <h3 className="text-2xl font-semibold mb-6">ENVÍANOS UN MENSAJE</h3>
            <div className="bg-amber-100 border-l-4 border-amber-500 p-4 mb-6">
              <p className="text-amber-700 text-sm"><strong>Demo:</strong> Este formulario guarda los datos en localStorage y los muestra en consola.</p>
            </div>

            {status && <div className="mb-4 text-green-700">{status}</div>}

            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">NOMBRE</label>
                  <input name="firstName" value={form.firstName} onChange={handleChange} required className="w-full px-4 py-3 border border-gray-300" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">APELLIDOS</label>
                  <input name="lastName" value={form.lastName} onChange={handleChange} required className="w-full px-4 py-3 border border-gray-300" />
                </div>
              </div>
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">EMAIL</label>
                <input type="email" name="email" value={form.email} onChange={handleChange} required className="w-full px-4 py-3 border border-gray-300" />
              </div>
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">ASUNTO</label>
                <select name="subject" value={form.subject} onChange={handleChange} required className="w-full px-4 py-3 border border-gray-300">
                  <option value="">Selecciona un asunto</option>
                  <option value="general">Consulta general</option>
                  <option value="product">Información de producto</option>
                  <option value="order">Estado de pedido</option>
                  <option value="return">Devoluciones</option>
                  <option value="other">Otro</option>
                </select>
              </div>
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">MENSAJE</label>
                <textarea name="message" value={form.message} onChange={handleChange} rows="5" required className="w-full px-4 py-3 border border-gray-300 resize-none"></textarea>
              </div>

              <button type="submit" className="w-full bg-gray-900 text-white py-4 px-6 hover:bg-gray-800 transition-colors font-semibold tracking-wider">ENVIAR MENSAJE</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
