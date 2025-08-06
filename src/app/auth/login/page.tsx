import {Container, Flex, Heading, Card, Text } from "@radix-ui/themes";
import SignInForm  from "@/components/auth/SignInForm";


export default function LoginPage() {
  return (
   <>
    <Container size="1" height="100%" className="p-3 m:p-0">
        <Flex className="h-[calc(100vh-10rem)] w-full items-center">
            <Card className="w-full p-7">
                <Heading>Sign In</Heading>
                <SignInForm />
            </Card>
        </Flex>

    </Container>
   
   </>
  );
}
