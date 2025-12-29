import Empleado from '../models/Empleado.js';
import bcrypt from 'bcrypt';

export const registrarEmpleado = async (req, res) => {
  try {
    const { nombre, celular, email, password } = req.body;
    if (!nombre || !celular || !email || !password)
      return res.status(400).json({ msg: 'Faltan datos' });

    const existe = await Empleado.findOne({ email });
    if (existe) return res.status(400).json({ msg: 'Email ya existe' });

    const hash = await bcrypt.hash(password, 10);

    const empleado = new Empleado({
      nombre,
      celular,
      email,
      password: hash,
      photo: req.file?.filename
    });

    await empleado.save();
    res.json({ msg: 'Empleado registrado' });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};
