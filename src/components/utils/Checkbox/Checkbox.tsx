'use client';
import React, { useEffect, useRef } from 'react';

interface CheckboxProps {
	indeterminate: boolean;
}

const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
	({ indeterminate, ...rest }, ref) => {
		const defaultRef = useRef<HTMLInputElement>(null);
		const resolvedRef: any = ref ?? defaultRef;

		useEffect(() => {
			if (resolvedRef.current) {
				resolvedRef.current.indeterminate = indeterminate || false;
			}
		}, [resolvedRef, indeterminate]);

		return <input type="checkbox" ref={resolvedRef} {...rest} />;
	}
);

export default Checkbox;

Checkbox.displayName = 'Checkbox';
