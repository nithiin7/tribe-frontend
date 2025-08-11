import { apartmentSchema } from '@helpers/validations';
import { yupResolver } from '@hookform/resolvers/yup';
import { bindActionCreators } from '@reduxjs/toolkit';
import * as apartmentActions from '@store/apartment/actions';
import { useAppDispatch } from '@store/hooks';
import { useState } from 'react';
import { Controller, SubmitHandler, useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { ApartmentInputs } from 'types/inputs';

import Button from '@components/utils/Button';
import Modal from '@components/utils/Modal';
import TextInput from '@components/utils/TextInput';
import styles from './CreateApartmentModal.module.scss';

interface Props {
	className?: string;
	variant?: string;
	isModalOpen: boolean;
	closeModal: () => void;
	getApartmentData: () => void;
}

const CreateApartmentModal = (props: Props) => {
	const { className, variant, isModalOpen, closeModal, getApartmentData } =
		props;

	const [loading, setLoading] = useState<boolean>(false);

	const dispatch = useAppDispatch();
	const actions = bindActionCreators(apartmentActions, dispatch);

	const {
		handleSubmit,
		formState: { errors },
		control,
		reset,
	} = useForm<ApartmentInputs>({
		resolver: yupResolver(apartmentSchema),
		defaultValues: {
			apartmentNumber: '',
			floor: '',
		},
	});

	const onSubmit: SubmitHandler<ApartmentInputs> = async (data) => {
		setLoading(true);

		try {
			const payload = {
				floor: data.floor,
				apartmentNumber: data.apartmentNumber,
			};
			const res: any = await (
				actions.createApartment(payload) as unknown as { unwrap: () => unknown }
			).unwrap();
			if (res?.success) {
				toast.success('Apartment Created');
				closeModal();
				reset();
				getApartmentData();
				setLoading(false);
			} else {
				toast.error(res.message);
				setLoading(false);
			}
		} catch (err) {
			toast.error('Some error occurred while creating apartment');
			setLoading(false);
		}
	};

	return (
		<form
			className={`${styles.CreateApartmentModal} ${
				styles[`CreateApartmentModal__${variant}`]
			} ${className}`}
			onSubmit={handleSubmit(onSubmit)}
		>
			<Modal
				isOpen={isModalOpen}
				onClose={closeModal}
				heading="New Apartment"
				subHeading="Create a new apartment"
			>
				<div className="CreateApartment__container">
					<div className="CreateApartment__row">
						<Controller
							control={control}
							name="floor"
							render={({ field }) => (
								<TextInput
									{...field}
									type="number"
									label="Floor*"
									placeholder="Enter Floor"
									errors={
										errors?.floor?.message
											? [String(errors.floor.message)]
											: undefined
									}
								/>
							)}
						/>
						<Controller
							control={control}
							name="apartmentNumber"
							render={({ field }) => (
								<TextInput
									{...field}
									type="text"
									label="Apartment Number*"
									placeholder="Enter Apartment Number"
									errors={
										errors?.apartmentNumber?.message
											? [String(errors.apartmentNumber.message)]
											: undefined
									}
								/>
							)}
						/>
					</div>
					<div className="CreateApartment__button">
						<Button label="Create" type="submit" loading={loading} />
					</div>
				</div>
			</Modal>
		</form>
	);
};

export default CreateApartmentModal;
