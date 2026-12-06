import { Header } from "@/components/common/header";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import SignInForm from "./components/sign-in-form";
import SignUpForm from "./components/sign-up-form";

const Authentication = async () => {
  return (
    <>
      <Header />

      <main className="desktop-container flex justify-center py-12">
        <div className="w-full max-w-[560px]">
          <Tabs defaultValue="sign-in" className="w-full">
            <TabsList className="w-full">
              <TabsTrigger value="sign-in">Entrar</TabsTrigger>
              <TabsTrigger value="sign-up">Criar conta</TabsTrigger>
            </TabsList>
            <TabsContent value="sign-in" className="w-full">
              <SignInForm />
            </TabsContent>
            <TabsContent value="sign-up" className="w-full">
              <SignUpForm />
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </>
  );
};

export default Authentication;
