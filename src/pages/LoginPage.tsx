import { Navigate, useNavigate } from "react-router";
import { useAuthStore } from "../stores/useAuthStore";
import type { User } from "../types";
import { useForm } from "react-hook-form";
import { loginSchema, type LoginFormValues } from "../schemas/loginSchema";
import { zodResolver } from "@hookform/resolvers/zod";

const FAKE_USER: User = {
  id: "1",
  name: "Аня",
  email: "fwefwe",
};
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
  if (user) {
    return <Navigate to="/" replace></Navigate>;
  }

  function onValid(data: LoginFormValues) {
    login({ ...FAKE_USER, email: data.email }, "Fake-token");
    navigate("/", { replace: true });
  }

  return (
    <>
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

        <button type="submit">Войти</button>
      </form>
    </>
  );
}

export default LoginPage;
