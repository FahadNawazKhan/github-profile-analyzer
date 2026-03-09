export const validate = (req, res, next) => {
    const { name } = req.params

    if (!name) {
        res.status(400).json({
            message: 'username is required'
        })
        return;
    }

    if (name.length > 39) {
        res.status(400).json({
            message: 'username too long'
        })
        return;
    }

    const allowed = /^[a-zA-Z0-9-]+$/
    if (!allowed.test(name)) {
        res.status(400).json({
            message: 'invalid username format'
        })
        return;
    }

    next()
}