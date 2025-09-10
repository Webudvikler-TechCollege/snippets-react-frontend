import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { useNavigate, useParams } from "react-router-dom"

export const CommentsForm = ({ product_id }) => {
    const { loginData } = useAuth()
    const navigate = useNavigate()
    const { register, handleSubmit, formState: { errors } } = useForm()

    const onSubmit = async data => {
        const endpoint = ""
    }

    return (
        <div>CommentsForm</div>
    )
}