import { Length } from '../../src/decorator/decorators';
import { Validator } from '../../src/validation/Validator';

const validator = new Validator();

describe('tmp', () => {
  it('shows messages', async () => {
    class A {
      @Length(2, 5, { each: true })
      tags: string[];
    }
    const a = new A();
    a.tags = ['ok', 'way-too-long-value'];
    const errors = await validator.validate(a);
    console.log(JSON.stringify(errors, null, 2));
  });
});
