"use client"

import {cn} from "@/lib/utils"
import {Button} from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {Input} from "@/components/ui/input"
import {Label} from "@/components/ui/label"
import {useActionState, useState} from "react"
import axios from "axios";
import {authenticate} from '@/lib/actions';

export function LoginForm({
                            className,
                            ...props
                          }: React.ComponentProps<"div">) {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, formAction, isPending] = useActionState(
    authenticate,
    undefined,
  );
  const loginHandler = async (e: object) => {
    // @ts-expect-error for prevent default
    e.preventDefault();

    const formData = new FormData();

    formData.append('username', username);
    formData.append('password', password);

    await axios.post(`/api/auth`, {username: username, password: password})
      .then((response) => {
        console.log(response)
        // Router.push('/dashboard');
      })
      .catch((error) => {
        console.log(error)
        //assign error to state "validation"
        // setValidation(error.response.data);
      })


  }

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader>
          <CardTitle>Login to your account</CardTitle>
        </CardHeader>
        <CardContent>
          <form action={formAction}>
            <div className="flex flex-col gap-6">
              <div className="grid gap-3">
                <Label htmlFor="username">Username/Email</Label>
                <Input
                  tabIndex={1}
                  id="username"
                  required
                  value={username} onChange={(e) => setUsername(e.target.value)}
                />
              </div>
              <div className="grid gap-3">
                <div className="flex items-center">
                  <Label htmlFor="password">Password</Label>
                  <a
                    href="#"
                    className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                  >
                    Forgot your password?
                  </a>
                </div>
                <Input tabIndex={2} id="password" type="password" required value={password}
                       onChange={(e) => setPassword(e.target.value)}/>
              </div>
              <div className="flex flex-col gap-3">
                <Button type="submit" className="w-full" aria-disabled={isPending}>
                  Login
                </Button>
              </div>
            </div>
            <div
              className="flex h-8 items-end space-x-1"
              aria-live="polite"
              aria-atomic="true"
            >
              {errorMessage && (
                <>
                  <p className="text-sm text-red-500">{errorMessage}</p>
                </>
              )}
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
