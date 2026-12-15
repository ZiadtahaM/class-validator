import { ArrayUnique } from '../../src/decorator/array/ArrayUnique';
import { Validator } from '../../src/validation/Validator';

const validator = new Validator();

describe('ArrayUnique', () => {
  it('accepts an array holding a single NaN', () => {
    class MyClass {
      @ArrayUnique()
      values: number[];
    }

    const model = new MyClass();
    model.values = [NaN];

    return validator.validate(model).then(errors => {
      expect(errors.length).toEqual(0);
    });
  });

  it('rejects an array holding two NaNs', () => {
    class MyClass {
      @ArrayUnique()
      values: number[];
    }

    const model = new MyClass();
    model.values = [NaN, NaN];

    return validator.validate(model).then(errors => {
      expect(errors.length).toEqual(1);
      expect(errors[0].constraints).toEqual({ arrayUnique: "All values's elements must be unique" });
    });
  });

  it('still rejects repeated values and repeated object references', () => {
    class MyClass {
      @ArrayUnique()
      values: unknown[];
    }

    const model = new MyClass();
    const shared = { id: 1 };
    model.values = ['a', 'a', shared, shared];

    return validator.validate(model).then(errors => {
      expect(errors.length).toEqual(1);
    });
  });

  it('still accepts distinct object references', () => {
    class MyClass {
      @ArrayUnique()
      values: unknown[];
    }

    const model = new MyClass();
    model.values = [{ id: 1 }, { id: 1 }];

    return validator.validate(model).then(errors => {
      expect(errors.length).toEqual(0);
    });
  });
});
