import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'
import repository from '../repositories/UsuarioRepository.js'

const JWT_SECRET = 'zMxNgV1cjUcjKnSCOZykseZaoYvUVPBtYqBOTZmJW2P';

const generarToken = (nombre, email, admin) => {
    return jwt.sign({ nombre, email, admin },
        JWT_SECRET,
        { expiresIn: '7d' }
    )
}

const registrar = async (userData) => {

    try {
        const { nombre, apellido, email, dni, password, telefono, direccion, ciudad, imagen } = userData;

        if (!nombre || !apellido || !email || !dni || !password) {
            return {
                success: false,
                message: 'Proporcione todos los campos requeridos.'
            }
        }

        const existe = await repository.findByEmailOrDni(email, dni);
        
        if (existe) {
            return { 
                success: false, 
                message: 'El Email o DNI ya se encuentran registrados.' 
            }
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const nuevoUsuario = {
            nombre,
            apellido,
            email,
            dni,
            password: hashedPassword,
            telefono: telefono || null,
            direccion: direccion || null,
            ciudad: ciudad || null,
            imagen: imagen || null,
            admin: false, 
            estado: 'activo'
        }

        const usuarioCreado = await repository.create(nuevoUsuario)

        const token = generarToken(nombre, email, nuevoUsuario.admin);

        return {
            success: true,
            message: "Usuario creado exitosamente",
            token,
            usuario: usuarioCreado
        }
    } catch (error) {
        console.log('error al registrar usuario')
        console.log(error)
        return null;
    }
}

const login = async ({ email, password }) => {

    if (!email || !password) {
        return {
            success: false,
            message: "Email o password incorrectos."
        }
    }

    const usr = await repository.findByEmail(email);

    if (!usr) {
        return {
            success: false,
            message: "Email o password incorrectos."
        }
    }

    const isPasswordValid = await bcrypt.compare(password, usr.password);

    if (!isPasswordValid) {
        return {
            success: false,
            message: "Email o password incorrectos."
        }
    }

    const token = generarToken(usr.nombre, usr.email, usr.admin);

    return {
        success: true,
        message: 'Inicio de sesión exitoso',
        token,
        usuario: { ...usr.dataValues } 
    }
}

const UsuarioService = { registrar, login }

export default UsuarioService;