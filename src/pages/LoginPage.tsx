import { Navigate, useNavigate } from "react-router";
import { useAuthStore } from "../stores/useAuthStore";

import { useForm } from "react-hook-form";
import { loginSchema, type LoginFormValues } from "../schemas/loginSchema";
import { zodResolver } from "@hookform/resolvers/zod";

import { getErrorText } from "../utils/getErrorText";
import { useMutation } from "@tanstack/react-query";
import { loginRequest } from "../api/auth";

function LoginPage() {
  "use no memo";
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
    mode: "onTouched",
  });
  const login = useAuthStore((state) => state.login);

  const user = useAuthStore((state) => state.user);
  const navigate = useNavigate();  


  function onValid(data: LoginFormValues) {
    loginMutation.mutate(data)
  }


  const loginMutation = useMutation({
    mutationFn:(data:LoginFormValues)=> loginRequest(data.email,data.password),
    onSuccess: (result)=>{
        login(result.user,result.token) 
        navigate("/", {replace:true})
    }

  })
  if (user) {
    return <Navigate to="/" replace></Navigate>;
  }


  return (
    <>
    <h2>Вход</h2>
      <form onSubmit={handleSubmit(onValid)} noValidate>
        <input
          type="email"
          {...register("email")}
          aria-invalid={errors.email ? true : false}
        />
        {errors.email && <p className="form-error">{errors.email.message}</p>}

        <input
          type="password"
          {...register("password")}
          aria-invalid={errors.password ? true : false}
        />
        {errors.password && (
          <p className="form-error">{errors.password.message}</p>
        )}
        {loginMutation.isError && <p className="form-error">{getErrorText(loginMutation.error)}</p>}
        <button type="submit" disabled={loginMutation.isPending}>{loginMutation.isPending ? "Вхожу...": "Войти"}</button>
      </form>
    </>
  );
}

export default LoginPage;
