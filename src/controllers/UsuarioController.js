import repository from '../repositories/UsuarioRepository.js';
import usuarioService from '../services/UsuarioService.js'; 

const sendResults = (result, res, message) => {
    if (result)
        return res.status(200).json(result);
    else
        return res.status(500).json({ message });
};

const registrar = async (req, res) => {
    try {
        const userData = req.body;
        const response = await usuarioService.registrar(userData);

        if (response.success)
            return res.status(201).json(response);
        else
            return res.status(400).json(response);

    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: "Error inesperado en registro." })
    }
}

const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const result = await usuarioService.login({ email, password });

        if (result.success)
            return res.status(200).json(result);
        else
            return res.status(401).json(result);

    } catch (err) {
        console.log(err);
        return res.status(500).json({ message: "Error inesperado en login." })
    }
}

const findAll = async (req, res) => {
    const respuesta = await repository.findAll();
    return sendResults(respuesta, res, 'No se han encontrado usuarios.');
};

const findOne = async (req, res) => {
    const id = req.params.id;
    const result = await repository.findOne(id);
    return sendResults(result, res, 'Usuario no encontrado.');
};

const create = async (req, res) => {
    const object = req.body;
    const createdObj = await repository.create(object);
    return sendResults(createdObj, res, 'Error al crear el usuario.');
};

const update = async (req, res) => {
    const object = req.body;
    const updatedObj = await repository.update(object);
    return sendResults(updatedObj, res, 'Error al actualizar usuario.');
};

const remove = async (req, res) => {
    const id = req.params.id;
    const result = await repository.remove(id);
    return sendResults(result, res, 'Error al eliminar el usuario.');
};

const changePassword = async (req, res) => {
    const id = req.params.id;
    const { passwordActual, passwordNueva } = req.body;

    if (!passwordActual || !passwordNueva) {
        return res.status(400).json({
            message: 'Debe enviar passwordActual y passwordNueva.'
        });
    }

    const user = await repository.findOne(id);

    if (!user) {
        return res.status(404).json({ message: 'Usuario no encontrado.' });
    }

    
    
    if (user.password !== passwordActual) {
        return res.status(400).json({ message: 'Contraseña actual incorrecta.' });
    }

    const payload = {
        ...user.dataValues,
        password: passwordNueva
    };

    const updated = await repository.update(payload);

    if (!updated) {
        return res.status(500).json({ message: 'Error al actualizar contraseña.' });
    }

    return res.status(200).json({ message: 'Contraseña actualizada correctamente.' });
};


export default { findAll, findOne, create, update, remove, registrar, login, changePassword };