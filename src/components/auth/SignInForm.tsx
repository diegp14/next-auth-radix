import {Flex} from '@radix-ui/themes';

function SignInForm() {
  return (
    <form>
        <Flex direction="column" gap="2">
          <label>
            Email:
            <input type="email" name="email" required />
          </label>
          <label>
            Password:
            <input type="password" name="password" required />
          </label>
          <button type="submit">Sign In</button>
        </Flex>
    </form>
  )
  
  ;
}
export default SignInForm;